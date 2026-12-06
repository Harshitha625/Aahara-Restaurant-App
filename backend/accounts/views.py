import hashlib
import secrets
from datetime import timedelta

from django.contrib.auth.hashers import make_password, check_password
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.mail import send_mail
from django.core.validators import validate_email
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import RefreshToken

from .models import PendingRegistration


def generate_pending(pending):
    otp = f'{secrets.randbelow(1000000):06d}'
    pending.otp_hash = hashlib.sha256(otp.encode()).hexdigest()
    pending.expires_at = timezone.now() + timedelta(minutes=10)
    pending.save(update_fields=['otp_hash', 'expires_at'])
    send_mail(
        'Verify your Aahara account',
        f'Your Aahara verification code is {otp}. It expires in 10 minutes.',
        None,
        [pending.email],
        fail_silently=False,
    )


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        name = str(request.data.get('name', '')).strip()
        email = str(request.data.get('email', '')).strip().lower()
        password = str(request.data.get('password', ''))
        confirm_password = str(request.data.get('confirmPassword', ''))

        if len(name) < 2:
            return Response({'message': 'Please enter your name.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            validate_email(email)
        except ValidationError:
            return Response({'message': 'Please enter a valid email address.'}, status=status.HTTP_400_BAD_REQUEST)

        domain = email.rsplit('@', 1)[-1].lower()
        if domain in {'mailinator.com', 'tempmail.com', '10minutemail.com', 'guerrillamail.com'}:
            return Response({'message': 'Disposable email addresses are not accepted.'}, status=status.HTTP_400_BAD_REQUEST)
        if confirm_password and password != confirm_password:
            return Response({'message': 'Passwords do not match.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            validate_password(password)
        except ValidationError as error:
            return Response({'message': ' '.join(error.messages)}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(username=email).exists() or User.objects.filter(email=email).exists():
            return Response({'message': 'An account already exists with this email.'}, status=status.HTTP_409_CONFLICT)

        pending = PendingRegistration.objects.update_or_create(
            email=email,
            defaults={
                'name': name,
                'password_hash': make_password(password),
                'otp_hash': 'pending',
                'expires_at': timezone.now(),
            },
        )[0]

        try:
            generate_pending(pending)
        except Exception:
            pending.delete()
            return Response({'message': 'We could not send a verification email. Please try again.'}, status=status.HTTP_502_BAD_GATEWAY)

        return Response({'verificationRequired': True, 'email': email}, status=status.HTTP_201_CREATED)


class VerifyEmailView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = str(request.data.get('email', '')).strip().lower()
        otp = str(request.data.get('otp', '')).strip()

        if len(otp) != 6 or not otp.isdigit():
            return Response({'message': 'Enter the 6-digit verification code.'}, status=status.HTTP_400_BAD_REQUEST)

        pending = PendingRegistration.objects.filter(email=email).first()
        if not pending:
            return Response({'message': 'No pending registration was found. Please register again.'}, status=status.HTTP_404_NOT_FOUND)
        if pending.expires_at < timezone.now():
            return Response({'message': 'This code has expired. Request a new one.'}, status=status.HTTP_400_BAD_REQUEST)
        if not secrets.compare_digest(pending.otp_hash, hashlib.sha256(otp.encode()).hexdigest()):
            return Response({'message': 'The verification code is incorrect.'}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(username=email).exists() or User.objects.filter(email=email).exists():
            pending.delete()
            return Response({'message': 'An account already exists with this email.'}, status=status.HTTP_409_CONFLICT)

        user = User.objects.create_user(
            username=email,
            email=email,
            password=None,
            first_name=pending.name,
            is_active=True,
        )
        user.password = pending.password_hash
        user.save(update_fields=['password'])
        pending.delete()

        refresh = RefreshToken.for_user(user)
        return Response({
            'token': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {'id': user.id, 'name': user.first_name, 'email': user.email, 'is_staff': user.is_staff},
        })


class ResendVerificationView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = str(request.data.get('email', '')).strip().lower()
        pending = PendingRegistration.objects.filter(email=email).first()
        if not pending:
            if User.objects.filter(username=email, is_active=True).exists():
                return Response({'message': 'This email is already verified.'})
            return Response({'message': 'No pending registration was found.'}, status=status.HTTP_404_NOT_FOUND)

        try:
            generate_pending(pending)
        except Exception:
            return Response({'message': 'We could not send an email. Please try again.'}, status=status.HTTP_502_BAD_GATEWAY)
        return Response({'message': 'A new verification code has been sent.'})


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = str(request.data.get('email', '')).strip().lower()
        password = str(request.data.get('password', ''))

        pending = PendingRegistration.objects.filter(email=email).first()
        if pending:
            if check_password(password, pending.password_hash):
                return Response({'message': 'Please verify your email first.', 'verificationRequired': True, 'email': email}, status=status.HTTP_403_FORBIDDEN)
            return Response({'message': 'Email or password is incorrect.'}, status=status.HTTP_401_UNAUTHORIZED)

        user = User.objects.filter(username=email).first()
        if not user:
            user = User.objects.filter(email=email).first()

        if not user:
            return Response({'message': 'Email or password is incorrect.'}, status=status.HTTP_401_UNAUTHORIZED)

        serializer = TokenObtainPairSerializer(data={'username': user.username, 'password': password})
        if not serializer.is_valid():
            return Response({'message': 'Email or password is incorrect.'}, status=status.HTTP_401_UNAUTHORIZED)

        return Response({
            'token': serializer.validated_data['access'],
            'refresh': serializer.validated_data['refresh'],
            'user': {'id': user.id, 'name': user.first_name or user.username, 'email': user.email, 'is_staff': user.is_staff},
        })


class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({'user': {
            'id': user.id,
            'name': user.first_name or user.username,
            'email': user.email,
            'is_staff': user.is_staff,
        }})


class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        current_password = str(request.data.get('currentPassword', ''))
        new_password = str(request.data.get('newPassword', ''))
        confirm_password = str(request.data.get('confirmPassword', ''))

        if not request.user.check_password(current_password):
            return Response({'message': 'Current password is incorrect.'}, status=status.HTTP_400_BAD_REQUEST)
        if new_password != confirm_password:
            return Response({'message': 'New passwords do not match.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            validate_password(new_password, request.user)
        except ValidationError as error:
            return Response({'message': ' '.join(error.messages)}, status=status.HTTP_400_BAD_REQUEST)

        request.user.set_password(new_password)
        request.user.save()
        return Response({'message': 'Password updated successfully.'})

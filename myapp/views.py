from django.shortcuts import render, redirect
from django.core.mail import send_mail
from django.conf import settings
from django.contrib import messages


def home(request):

    if request.method == "POST":

        name = request.POST.get('name')
        email = request.POST.get('email')
        message = request.POST.get('message')

        try:
            send_mail(
                subject=f'New Contact From {name}',
                message=f'''
Name: {name}

Email: {email}

Message:
{message}
''',
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=['chotiladkiho@gmail.com'],
                fail_silently=False,
            )

            # SUCCESS POPUP
            messages.success(request, "Message sent successfully!")

        except Exception as e:
            # ERROR POPUP
            messages.error(request, "Message failed to send!")

        return redirect('home')

    return render(request, 'index.html')


def downloadcv(request):
    return render(request, 'downloadcv.html')
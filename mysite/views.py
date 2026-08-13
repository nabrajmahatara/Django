from django.shortcuts import render,get_object_or_404
from django.http import HttpResponse
from mysite.models import MyDetail, Qualification, Certificate, Experience ,Project, Skill,SocialLink
from post.models import Blog
from .models import Contact
from django.contrib import messages
from django.shortcuts import redirect



# Create your views here.


def home(request):
    my_detail = MyDetail.objects.first()
    qualifications = Qualification.objects.all()
    certificates =   Certificate.objects.all()
    experiences=Experience.objects.all()
    skills = Skill.objects.all()
    socials = SocialLink.objects.all()

    if request.method == "POST":
        Contact.objects.create(
            name=request.POST.get("name"),
            email=request.POST.get("email"),
            subject=request.POST.get("subject"),
            message=request.POST.get("message"),
        )

        messages.success(request, "Message sent successfully!")
        return redirect("home")
    
    # print(my_detail)
    # print(my_detail.first_name)
    # print(my_detail.hobbies)
    # print(my_detail.last_name)
    # print(my_detail.address)
    # print(my_detail.profile_image)
    # print(my_detail.email)
    # print(my_detail.bio)
    context = {
        'detail':my_detail,
        'qualifications':qualifications,
        'certificates':certificates,
        'experiences':experiences,
        "skills": skills,
        "socials": socials,
        "blogs": Blog.objects.order_by("-created_at")[:3],
        
# 'fname':my_detail.first_name,
# 'last_name':my_detail.last_name,
# 'profileimage':my_detail.profile_image,
# 'hobbies':my_detail.hobbies,
# 'email':my_detail.email

    }

    return render(request, "mysite/home.html", context)

def about(request):

    detail = MyDetail.objects.first()

    return render(
        request,
        "mysite/about.html",
        {
            "detail": detail
        }
    )

def cv(request):

    detail = MyDetail.objects.first()

    qualifications = Qualification.objects.all()

    experiences = Experience.objects.all()

    certificates = Certificate.objects.all()

    return render(

        request,

        "mysite/cv.html",

        {

            "detail": detail,

            "qualifications": qualifications,

            "experiences": experiences,

            "certificates": certificates,

        }

    )

def projects(request):

    context = {
        "projects": Project.objects.all()
    }

    return render(
        request,
        "mysite/projects.html",
        context
    )
def social(request):
    socials = SocialLink.objects.all()

    return render(
        request,
        "mysite/social.html",
        {
            "socials": socials
        }
    )
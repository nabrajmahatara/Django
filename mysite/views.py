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
    qualifications = Qualification.objects.all().order_by("-start_year")
    certificates = Certificate.objects.all().order_by("-issue_date")
    experiences = Experience.objects.all().order_by("-start_year")
    projects_list = Project.objects.all().order_by("-created_at")
    skills = Skill.objects.all().order_by("-percentage")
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

    context = {
        "detail": my_detail,
        "qualifications": qualifications,
        "certificates": certificates,
        "experiences": experiences,
        "projects": projects_list,
        "skills": skills,
        "socials": socials,
        "blogs": Blog.objects.order_by("-created_at")[:3],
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
        "projects": Project.objects.all().order_by("-created_at")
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
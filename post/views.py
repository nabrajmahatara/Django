from django.shortcuts import render, get_object_or_404
from django.http import HttpResponse
from post.models import Blog, Tag, Author
from django.db.models import Q

# Create your views here.

# def blog(request):
#     return render(request, "post/Blog.html")

# def blog_details(request):
#      return render(request, "post/Blog_details.html")

def blog(request):
    search = request.GET.get('search', '')
    blogs = Blog.objects.all().order_by("-created_at")
    tags = Tag.objects.all()
    authors =Author.objects.all() 
    if search:
        blogs = blogs.filter(
            Q(title__icontains=search) |
            Q(content__icontains=search)
        )
    context={
        "blogs": blogs,
        'tags':tags,
        'authors':authors,
        "search": search,

    }
    
    return render(request, "post/blog.html", context) 



def blog_details(request, id):
    post = get_object_or_404(Blog, id=id)

    context = {
        "post": post
    }

    return render(request, "post/blog_details.html", context)

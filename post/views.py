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
    active_tag = request.GET.get('tag', '')
    blogs = Blog.objects.all().order_by("-created_at")
    tags = Tag.objects.all()
    authors = Author.objects.all()
    if search:
        blogs = blogs.filter(
            Q(title__icontains=search) |
            Q(content__icontains=search)
        )
    if active_tag:
        blogs = blogs.filter(tags__name__iexact=active_tag)
    context = {
        "blogs": blogs,
        "tags": tags,
        "authors": authors,
        "search": search,
        "active_tag": active_tag,
    }
    return render(request, "post/blog.html", context)



def blog_details(request, id):
    post = get_object_or_404(Blog, id=id)

    context = {
        "post": post
    }

    return render(request, "post/blog_details.html", context)

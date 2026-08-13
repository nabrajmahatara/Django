"""
URL configuration for portfolio project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from django.http import HttpResponse
from django.conf.urls.static import static
from mysite.views import home, about, cv, projects, social
from post.views import blog, blog_details
from django.conf import settings


urlpatterns = [
    path('', home, name='home'),
    path('about/', about, name='about',),
    path('cv/', cv, name='cv'),
    path('projects/', projects, name='projects'),
    path('blog/', blog, name='blog'),
    path('blog/<int:id>/', blog_details, name='blog_details'),  
    path("social/", social, name="social"),
    path('admin/', admin.site.urls),
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

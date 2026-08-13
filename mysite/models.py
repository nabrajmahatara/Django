from django.db import models


# Create your models here.

class MyDetail(models.Model):
    first_name = models.CharField(max_length=50)
    middle_name = models.CharField(max_length=50, blank=True, null=True)
    last_name = models.CharField(max_length=50)
    address = models.CharField(max_length=100)
    dob = models.DateTimeField()
    profile_image = models.ImageField(upload_to="profile/")
    email = models.EmailField()
    bio = models.TextField()
    is_student = models.BooleanField(default=True)
    hobbies = models.TextField()

    def __str__(self):
        return f'{self.first_name} {self.last_name}'

class Qualification(models.Model):
    title = models.CharField(max_length=250)
    start_year=models.DateField()
    end_year=models.DateField()
    institute = models.CharField(max_length=255)

    def __str__(self):
        return self.title

class Experience(models.Model):
    title = models.CharField(max_length=260)
    company = models.CharField(max_length=250)
    start_year = models.DateField()
    end_year = models.DateField(blank=True, null=True)
    is_current = models.BooleanField(default=False)
    skills = models.CharField(max_length=255)
    position = models.CharField(max_length=255)

    def __str__(self):
        return self.company

class Certificate(models.Model):
    title = models.CharField(max_length=250)
    issuing_organization = models.CharField(max_length=280)
    issue_date = models.DateField()

    def __str__(self):
        return self.title

class Project(models.Model):
    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to="projects/", blank=True, null=True)
    description = models.TextField()
    github = models.URLField(blank=True)
    live_demo = models.URLField(blank=True)
    technologies = models.CharField(max_length=250)
    created_at = models.DateField()

    def __str__(self):
        return self.title

class Contact(models.Model):
    name=models.CharField(max_length=100)
    email=models.EmailField()
    subject=models.CharField(max_length=200)
    message=models.TextField()
    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
class Skill(models.Model):
    name = models.CharField(max_length=100)
    percentage = models.IntegerField(default=80)

    def __str__(self):
        return self.name

class SocialLink(models.Model):
    PLATFORM_CHOICES = [
        ("GitHub", "GitHub"),
        ("LinkedIn", "LinkedIn"),
        ("Facebook", "Facebook"),
        ("Instagram", "Instagram"),
        ("Twitter", "Twitter"),
        ("YouTube", "YouTube"),
        ("Portfolio", "Portfolio"),
    ]

    platform = models.CharField(max_length=30, choices=PLATFORM_CHOICES)
    url = models.URLField()

    def __str__(self):
        return self.platform


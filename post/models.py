from django.db import models

# Create your models here.
class Author(models.Model):
    name=models.CharField(max_length=100)
    email= models.EmailField()

    def __str__(self):
        return self.name
class Tag(models.Model):
    name = models.CharField(max_length=100)
    def __str__(self):
        return self.name
    
class Blog(models.Model):
    title=models.CharField(max_length=500)
    image=models.ImageField(upload_to='posts/', blank=True, null=True)
    content=models.TextField()
    tags=models.ManyToManyField(Tag, blank=True)
    author=models.ForeignKey(Author, on_delete=models.PROTECT, related_name="posts")
    created_at= models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)

    def __str__(self):
            return self.title
    



   
    
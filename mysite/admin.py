from django.contrib import admin
from .models import MyDetail
from .models import Qualification
from .models import Experience
from .models import Certificate
from.models import Project
from.models import Contact
from.models import Skill
from.models import SocialLink



# Register your models here.

admin.site.register(MyDetail)
admin.site.register(Qualification)
admin.site.register(Experience)
admin.site.register(Certificate)
admin.site.register(Project)
admin.site.register(Contact)
admin.site.register(Skill)
admin.site.register(SocialLink)



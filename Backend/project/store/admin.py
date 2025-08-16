from django.contrib import admin
from .models import *

# Register your models here.
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'price','description', 'image')
    search_fields = ('title',)
    ordering = ('id',)

    class Media:
        css = {
            'all': ('css/admin_custom.css',)
        }

admin.site.register(Cart)
admin.site.register(CartItem)
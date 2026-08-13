from django.urls import path, include
from rest_framework import routers
from drf_spectacular.views import SpectacularAPIView,SpectacularSwaggerView
from .views import TaskViewSet

#api versioning
router = routers.DefaultRouter()
router.register(r'tasks', TaskViewSet,'task')


urlpatterns = [

    path('api/v1/', include(router.urls)),
    
    # Genera el archivo con los datos de tu API
    path('api/v1/', SpectacularAPIView.as_view(), name='schema'),
    
    # Crea la página interactiva idéntica a la que querías ver
    path('docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
]



from django.urls import path
from .import views

urlpatterns = [
    path("notes/", views.notes, name="notes"),
    path("notes/<slug:slug>/", views.note_detail, name="note_detail")
]



# end point :
# GET_ALL_NOTES : http://localhost:8000/notes/
#CREATE_NOTE : http://localhost:8000/notes/(IN POST MAN ADD the title, choise in fronte note)
# GET_SINGLE_NOTE : http://localhost:8000/notes/<slug:slug>/
# update_note : http://localhost:8000/notes/<slug:slug>/



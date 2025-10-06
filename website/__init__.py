from flask import Flask
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy


def create_app():
    app = Flask(__name__)
    app.config['SECRET_KEY'] = ''
    
    from .views import views
    from .auth import auth
    from .admin import admin
    
    
    app.register_blueprint(views, url_prefix='/')# localhost:500/about-us/home 
    app.register_blueprint(auth, url_prefix='/auth') #localhost:500/auth/sign_up
    app.register_blueprint(admin, url_prefix='/admin')#
    
    
    return app
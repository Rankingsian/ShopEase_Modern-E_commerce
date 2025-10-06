from . import  db
from flask_login import UserMixin
from datetime import datetime
from werkzeug.security import generate_password_hash,check_password_hash


class Customer(db.model, UserMixin):
    id = db.Column(db.integer, primary_key = True)
    email = db.Column(db.string(100), unique=True)
    username = db.Column(db.String)
    password_hash = db.Column(db.String(150))
    date_joined =  db.Column(db.DateTime(), default=datetime.utcnow)
    
    
    @property
    def password(self):
        raise AttributeError('Password is not a readable Attribute')
    
    
    @password.setter
    def password(self,password):
        self.password_hash = generate_password_hash(password =password)
    
    
    def verify_password(self,password):
        return check_password_hash(self.password_hash, password=password)
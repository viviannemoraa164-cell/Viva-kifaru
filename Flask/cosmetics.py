# import flask 
from flask import *
import pymysql 
import os

import pymysql.cursors

# initialize the app 
app=Flask(__name__)

app.config["UPLOAD_FOLDER"]="static/images"
# add products
# define your route/endpoint
@app.route("/api/add_product" , methods=["POST"])
# define ypur function 
def addproduct() :
    # get product inputs
    product_name=request.form["product_name"]
    product_brand=request.form["product_brand"]
    product_shade=request.form["product_shade"]
    product_weight=request.files["product_weight"]
    product_expiry=request.form["product_expiry"]
    product_price=request.form["product_price"]
    product_stock=request.form["product_stock"]
    product_photo=request.files["product_photo"]


    # get file name 
    filename=product_photo.filename
    
    photopath=os.path.join(app.config["UPLOAD_FOLDER"] ,filename)
    # save the photo 
    product_photo.save(photopath)

    # connection to database
    connection=pymysql.connect(host="localhost",user="root",password="" ,database="kifarusokogarden")

    # define cursor 
    cursor=connection.cursor()

    # define sql 
    sql="insert into product_details(product_name,product_brand,product_shade,product_weight,product_expiry,product_price,) values(%s,%s,%s,%s)"
    # define your data 
    data=(product_name,product_brand,product_shade, product_weight,product_expiry,product_price,product_stock,filename)
    # execute query
    cursor.execute(sql,data)
    # commit/save changes
    connection.commit()
    # return response /give a response
    return jsonify({"message" :"product add was successful"})

# run the app 
app.run(debug=True)



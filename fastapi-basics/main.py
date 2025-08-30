from fastapi import FastAPI, Depends, HTTPException
import uvicorn
from models import Product
from database import SessionLocal, engine
import database_models
from sqlalchemy.orm import Session

def main():
    print("Hello from fastapi-basics!")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

app = FastAPI()

database_models.Base.metadata.create_all(bind=engine)


@app.get("/")
async def greet():
    return {"message": "Hello World"}

products = [
    Product(id=1, name="Product 1", description="Description 1", price=10.99, quantity=5),
    Product(id=2, name="Product 2", description="Description 2", price=19.99, quantity=3),
    Product(id=3, name="Product 3", description="Description 3", price=29.99, quantity=2),
    Product(id=4, name="Product 4", description="Description 4", price=39.99, quantity=1),
    Product(id=5, name="Product 5", description="Description 5", price=49.99, quantity=0),
]

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    db = SessionLocal()
    if db.query(database_models.Product).count() == 0:
        db.add_all(database_models.Product(**product.dict()) for product in products)
    db.commit()
    db.close()

init_db()


@app.get("/products")
async def get_products(db: Session = Depends(get_db)):
    db_products = db.query(database_models.Product).all()
    return {"products": db_products}

@app.get("/products/{product_id}")
async def get_product(product_id: int, db: Session = Depends(get_db)):
    db_product = db.query(database_models.Product).filter(database_models.Product.id == product_id).first()
    if db_product:
        return {"product": db_product}
    return HTTPException(status_code=404, detail="Product not found")


@app.post("/products")
async def create_product(product: Product, db: Session = Depends(get_db)):
    db.add(database_models.Product(**product.model_dump()))
    db.commit()
    return {"product created": product}


@app.put("/products/{product_id}")
async def update_product(product_id: int, product: Product, db: Session = Depends(get_db)):
    db_product = db.query(database_models.Product).filter(database_models.Product.id == product_id).first()
    if db_product:
        db_product.name = product.name
        db_product.description = product.description
        db_product.price = product.price
        db_product.quantity = product.quantity
        db.commit()
        return {"message": "Product updated"}
    return HTTPException(status_code=404, detail="Product not found")


@app.delete("/products/{product_id}")
async def delete_product(product_id: int, db: Session = Depends(get_db)):
    db_product = db.query(database_models.Product).filter(database_models.Product.id == product_id).first()
    if db_product:
        db.delete(db_product)
        db.commit()
        return {"message": "Product deleted"}
    return HTTPException(status_code=404, detail="Product not found")

if __name__ == "__main__":
    main()

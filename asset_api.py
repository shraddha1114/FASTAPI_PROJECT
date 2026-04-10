from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Asset
from schemas import AssetCreate


def register_asset_routes(app):

    # Create Asset
    @app.post("/assets/")
    def create_asset(asset: AssetCreate, db: Session = Depends(get_db)):
        new_asset = Asset(**asset.dict())
        db.add(new_asset)
        db.commit()
        db.refresh(new_asset)
        return new_asset

    # Get All Assets
    @app.get("/assets/")
    def get_assets(db: Session = Depends(get_db)):
        return db.query(Asset).all()

    # Get Asset by ID
    @app.get("/assets/{asset_id}")
    def get_asset(asset_id: int, db: Session = Depends(get_db)):
        asset = db.query(Asset).filter(Asset.id == asset_id).first()

        if not asset:
            raise HTTPException(status_code=404, detail="Asset not found")

        return asset

    # Update Asset
    @app.put("/assets/{asset_id}")
    def update_asset(asset_id: int, asset: AssetCreate, db: Session = Depends(get_db)):
        db_asset = db.query(Asset).filter(Asset.id == asset_id).first()

        if not db_asset:
            raise HTTPException(status_code=404, detail="Asset not found")

        db_asset.name = asset.name
        db_asset.category = asset.category
        db_asset.purchase_date = asset.purchase_date
        db_asset.value = asset.value
        db_asset.warranty = asset.warranty
        db_asset.status = asset.status
        db_asset.is_assigned = asset.is_assigned

        db.commit()
        db.refresh(db_asset)

        return db_asset

    # Delete Asset
    @app.delete("/assets/{asset_id}")
    def delete_asset(asset_id: int, db: Session = Depends(get_db)):
        asset = db.query(Asset).filter(Asset.id == asset_id).first()

        if not asset:
            raise HTTPException(status_code=404, detail="Asset not found")

        db.delete(asset)
        db.commit()

        return {"message": "Asset deleted successfully"}

    # Assign Asset
    @app.put("/assign_asset/{asset_id}")
    def assign_asset(asset_id: int, db: Session = Depends(get_db)):
        asset = db.query(Asset).filter(Asset.id == asset_id).first()

        if not asset:
            raise HTTPException(status_code=404, detail="Asset not found")

        if asset.is_assigned:
            raise HTTPException(status_code=400, detail="Asset already assigned")

        asset.is_assigned = True

        db.commit()
        db.refresh(asset)

        return {"message": "Asset assigned successfully"}
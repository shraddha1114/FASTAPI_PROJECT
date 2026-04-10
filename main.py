from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String, Float, Date, Boolean
from pydantic import BaseModel
from datetime import date
from asset_api import register_asset_routes
from database import Base, engine, get_db

app = FastAPI(
    title="Asset Management",
    version="0.0.1",
    description="An asset is any valuable item that a company owns and uses for work."
)

Base.metadata.create_all(bind=engine)

# Register routes
register_asset_routes(app)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
from sqlalchemy import Column, Integer, String, Float, Date, Boolean
from database import Base

class Asset(Base):
    __tablename__ = "assets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String)
    purchase_date = Column(Date)
    value = Column(Float)
    warranty = Column(Integer)
    status = Column(String)
    is_assigned = Column(Boolean, default=False)
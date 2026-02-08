from sqlalchemy import Column, Integer, Float, String, ForeignKey, Date, DateTime, func
from sqlalchemy.orm import relationship

from app.core.database import Base


class Income(Base):
    __tablename__ = "incomes"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    client_id = Column(Integer, ForeignKey("clients.id"), nullable=True)
    service_id = Column(Integer, ForeignKey("services.id"), nullable=True)
    amount = Column(Float, nullable=False)
    payment_method = Column(String, nullable=True)
    date = Column(Date, nullable=False)
    notes = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    owner = relationship("User", back_populates="incomes")
    client = relationship("Client", back_populates="incomes")
    service = relationship("Service", back_populates="incomes")

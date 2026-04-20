from sqlalchemy.orm import Session
from typing import List, Optional

from app.models.task_model import Task
from app.schemas.task_schema import TaskCreate, TaskUpdate


def get_all(db: Session) -> List[Task]:
    return db.query(Task).order_by(Task.created_at.desc()).all()


def get_by_id(db: Session, task_id: int) -> Optional[Task]:
    return db.query(Task).filter(Task.id == task_id).first()


def create_task(db: Session, data: TaskCreate) -> Task:
    task = Task(title=data.title, description=data.description)
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def update_task(db: Session, task_id: int, data: TaskUpdate) -> Optional[Task]:
    task = get_by_id(db, task_id)
    if not task:
        return None
    if data.title is not None:
        task.title = data.title.strip()
    if data.description is not None:
        task.description = data.description
    if data.completed is not None:
        task.completed = data.completed
    db.commit()
    db.refresh(task)
    return task


def delete_task(db: Session, task_id: int) -> bool:
    task = get_by_id(db, task_id)
    if not task:
        return False
    db.delete(task)
    db.commit()
    return True


def get_stats(db: Session) -> dict:
    total     = db.query(Task).count()
    completed = db.query(Task).filter(Task.completed == True).count()
    pending   = total - completed
    return {"total": total, "completed": completed, "pending": pending}

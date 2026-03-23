import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { formatDate } from '../lib/utils'
import toast from 'react-hot-toast'
import api from '../lib/axios.js'

const NoteCard = ({ note }) => {
  const handleDelete = async (e, noteId) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to delete this note?")) {
        return;
    }
    try {
      await api.delete(`/notes/${noteId}`);
      toast.success("Note deleted successfully");
      
    } catch (error) {
      toast.error("Failed to delete note");
    }
  }
  return (
    <Link to={`/note/${note._id}`} className="card bg-base-100 rounded-lg shadow-md p-4 hover:shadow-lg transition-all border-t-4 border-solid duration-200">
      <div className='card-body'>
        <h3 className="card-title text-base-content">{note.title}</h3>
        <p className="card-content text-base-content/70 line-clamp-3">{note.content}</p>
        <div className='card-actions justify-between items-center mt-4'>
            <span className='text-sm text-base-content/60'>
                {formatDate(note.createdAt)}
            </span>
        </div>
        <div className='flex items-center gap-1'>
            <PenSquareIcon className='size-4'/>
            <button className='btn btn-ghost btn-xs text-error' onClick={(e)=> handleDelete(e, note._id)}>
                <Trash2Icon className='size-4'/>
            </button>

        </div>

      </div>
    </Link>
  )
}

export default NoteCard;

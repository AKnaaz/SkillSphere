import { AuthContext } from '../provider/AuthProvider';
import React, { use } from 'react';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const AddTasks = () => {
  const {user} = use(AuthContext);

  const handleAddTask = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const addData = Object.fromEntries(formData.entries());
    console.log(addData)

    fetch("https://assignment-ten-server-khaki.vercel.app/adds", {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(addData)
    })
    .then(res => res.json())
    .then(data => {
      if (data.insertedId) {
          Swal.fire({
          title: "Task Added Successfully",
          icon: "success",
          draggable: true
        });
      }
    })
  }

    return (
        <div className='w-1/2 mx-auto m-10 p-2 pb-4 shadow-2xl'
        style={{backgroundColor: 'var(--bg-color)', color: 'var(--text-color)',}}>
            <Link to="/">
            <button className='app btn btn-ghost flex items-center gap-2'><FaArrowLeftLong />Back To Home</button>
            </Link>
            <div className='text-center space-y-5 p-10'>
                <h1 className='app font-bold text-2xl'>Add Task</h1>
                <p className='text-sm text-gray-500'>Stay organized and boost your productivity. Add your tasks here and manage your to-do list effortlessly.</p>
            </div>

            <form onSubmit={handleAddTask} className="grid grid-cols-1 gap-5">
          
          <label className="label">Task Title</label>
          <input
            name='title'
            type="text"
            placeholder="Task Title"
            className="input input-bordered w-full"
            required
            style={{backgroundColor: 'var(--input-bg)', color: 'var(--input-text)',
          }}
          />

          <label className="label">Category</label>
          <select name='category' className="select select-bordered w-full" required
          style={{backgroundColor: 'var(--input-bg)', color: 'var(--input-text)',
          }}
          >
            <option value="" disabled selected>Select Category</option>
            <option value="Web Development">Web Development</option>
            <option value="Design">Design</option>
            <option value="Writing">Writing</option>
            <option value="Marketing">Marketing</option>
          </select>

          <label className="label">Description</label>
          <textarea
            name='description'
            placeholder="Description (what needs to be done)"
            className="textarea textarea-bordered w-full"
            rows={4}
            required
            style={{backgroundColor: 'var(--input-bg)', color: 'var(--input-text)',
          }}
          />

          <label className="label">Deadline</label>
          <input
            name='deadline'
            type="date"
            className="input input-bordered w-full"
            required
            style={{backgroundColor: 'var(--input-bg)', color: 'var(--input-text)',
          }}
          />

          <label className="label">Budget</label>
          <input
            name='budget'
            type="number"
            placeholder="Budget"
            className="input input-bordered w-full"
            required
            style={{backgroundColor: 'var(--input-bg)', color: 'var(--input-text)',
          }}
          />

          <label className="label">Email</label>
          <input
            name='email'
            type="email"
            value={user?.email || ""}
            readOnly
            className="input input-bordered w-full bg-gray-200 cursor-not-allowed"
            style={{backgroundColor: 'var(--input-bg)', color: 'var(--input-text)',
          }}
          />

          <label className='label'>Name</label>
          <input
            name='name'
            type="text"
            value={user?.displayName || ""}
            readOnly
            className="input input-bordered w-full bg-gray-200 cursor-not-allowed"
            style={{backgroundColor: 'var(--input-bg)', color: 'var(--input-text)',
          }}
          />

          <button type="submit" className="btn bg-purple-700 text-white w-full mt-2">
            Add Task
          </button>
        </form>
        </div>
    );
};

export default AddTasks;
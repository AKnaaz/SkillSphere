import { useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import React, { useContext, useEffect, useState } from 'react';
import Swal from 'sweetalert2';

const PostedTasks = () => {
  const [tasks, setTasks] = useState([]);
  const { user } = useContext(AuthContext);
  const userEmail = user?.email;
  const navigate = useNavigate();

  useEffect(() => {
    if (!userEmail) return;
    fetch(`https://assignment-ten-server-khaki.vercel.app/myadds?email=${userEmail}`)
      .then(res => res.json())
      .then(data => setTasks(data));
  }, [userEmail]);

  const handleBid = (id) => {
    navigate(`/task/${id}`, { state: { newBid: true } });
  };

  const handleDelete = (_id) => {
    console.log("Trying to delete:", _id); 

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://assignment-ten-server-khaki.vercel.app/adds/${_id}`, {
          method: "DELETE"
        })
          .then(res => res.json())
          .then(data => {
            console.log("Delete response:", data);
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your task has been deleted.", "success");
              const remaining = tasks.filter(task => task._id !== _id);
              setTasks(remaining);
            } else {
              Swal.fire("Failed!", "Task was not deleted.", "error");
            }
          })
          .catch(err => {
            console.error("Error deleting:", err);
            Swal.fire("Error!", "Something went wrong.", "error");
          });
      }
    });
  };

  return (
    <div className="p-4 overflow-x-auto">
  <h2 className="text-xl font-bold mb-4 text-center text-purple-700 app">My Posted Task</h2>
  <div className="min-w-[400px] md:min-w-full"> 
    <table className="w-full border border-purple-700 bg-purple-100 text-sm md:text-base">
      <thead>
        <tr className="bg-purple-100 text-purple-700 text-left">
          <th className="p-2">Title</th>
          <th className="p-2">Category</th>
          <th className="p-2">Budget</th>
          <th className="p-2">Deadline</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <tr key={task._id} className="border-t text-purple-700">
            <td className="p-2">{task.title}</td>
            <td className="p-2">{task.category}</td>
            <td className="p-2">${task.budget}</td>
            <td className="p-2">{task.deadline}</td>
            <td className="p-2 flex flex-col md:flex-row gap-2">
              <button 
                onClick={() => navigate(`/update/${task._id}`)} 
                className="btn bg-purple-700 text-white px-3 py-1 rounded-full">
                Update
              </button>
              <button 
                onClick={() => handleDelete(task._id)} 
                className="btn bg-purple-700 text-white px-3 py-1 rounded-full">
                Delete
              </button>
              <button 
                onClick={() => handleBid(task._id)} 
                className="btn bg-purple-700 text-white px-3 py-1 rounded-full">
                Bids
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

  );
};

export default PostedTasks;

import { AuthContext } from '../provider/AuthProvider';
import React, { use, useEffect, useState } from 'react';

const PostedTasks = () => {
    const [tasks, setTasks] = useState([]);
    const { user } = use(AuthContext);
    const userEmail = user?.email;

    useEffect(() => {
        fetch(`http://localhost:3000/myadds?email=${userEmail}`)
            .then(res => res.json())
            .then(data => setTasks(data));
    }, [userEmail]);

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4 text-center text-purple-700">My Posted Task</h2>
            <table className="w-full border border-purple-700 bg-purple-100">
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
                    {
                        tasks.map(task => (
                            <tr key={task._id} className="border-t text-purple-700">
                                <td className="p-2">{task.title}</td>
                                <td className="p-2">{task.category}</td>
                                <td className="p-2">${task.budget}</td>
                                <td className="p-2">{task.deadline}</td>
                                <td className="p-2 flex gap-2">
                                    <button className="bg-purple-700 text-white px-3 py-1 rounded">Update</button>
                                    <button className="bg-purple-700 text-white px-3 py-1 rounded">Delete</button>
                                    <button className="bg-purple-700 text-white px-3 py-1 rounded">Bids</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
};

export default PostedTasks;

import { useState, useEffect } from 'react';
import axios from 'axios';
import './DataFetcher.css';

const DataFetcher = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get('https://randomuser.me/api/');
            setData(response.data.results);
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);
    return (
        <div className="data-container">
            <h2>Neha's Api Data</h2>
            <button className="change-profile-btn" onClick={fetchData}>Change Profile</button>
            <div className="posts-grid">
                {data.map((user) => (
                    <div key={user.login.uuid} className="post-card">
                        <img src={user.picture.medium} alt={`${user.name.first} ${user.name.last}`} />
                        <h3>{`${user.name.first} ${user.name.last}`}</h3>
                        <p>Email: {user.email}</p>
                        <p>Location: {user.location.city}, {user.location.country}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DataFetcher;
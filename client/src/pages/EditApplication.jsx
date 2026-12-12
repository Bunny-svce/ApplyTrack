import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import ApplicationForm from '../components/ApplicationForm';
export default function EditApplication() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get(`/applications/${id}`).then(({data})=>setItem(data.application)).catch(err=>setError(err.response?.data?.message || 'Could not load application.')); }, [id]);
  if (error) return <div className="alert error">{error}</div>;
  if (!item) return <div className="loading-line">Loading application...</div>;
  return <ApplicationForm existing={item}/>;
}

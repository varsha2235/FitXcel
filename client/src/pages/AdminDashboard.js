import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Users, UserCheck, UserX, TrendingUp, Trash2, Mail, Eye, EyeOff } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedContact, setSelectedContact] = useState(null);
  const navigate = useNavigate();

  const fetchDashboardData = useCallback(async () => {
    try {
      const [statsResponse, usersResponse, contactsResponse] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/contacts')
      ]);

      setStats(statsResponse.data);
      setUsers(usersResponse.data);
      setContacts(contactsResponse.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      if (err.response?.status === 403) {
        navigate('/login');
      } else {
        setError('Failed to load dashboard data');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.delete(`/admin/users/${userId}`);
      setUsers(users.filter(user => user._id !== userId));
      // Refresh stats
      const statsResponse = await api.get('/admin/stats');
      setStats(statsResponse.data);
    } catch (err) {
      console.error('Error deleting user:', err);
      setError('Failed to delete user');
    }
  };

  const handleMarkAsRead = async (contactId) => {
    try {
      const contact = contacts.find(c => c._id === contactId);
      // Toggle between 'unread' and 'read'
      const newStatus = contact.status === 'unread' ? 'read' : 'unread';
      const updatedResponse = await api.patch(`/admin/contacts/${contactId}`, {
        status: newStatus
      });
      setContacts(contacts.map(c => c._id === contactId ? updatedResponse.data : c));
      setSelectedContact(updatedResponse.data);
      // Refresh stats
      const statsResponse = await api.get('/admin/stats');
      setStats(statsResponse.data);
    } catch (err) {
      console.error('Error updating contact:', err);
      setError('Failed to update contact');
    }
  };

  const handleResolveContact = async (contactId) => {
    try {
      const updatedResponse = await api.patch(`/admin/contacts/${contactId}`, {
        status: 'resolved'
      });
      setContacts(contacts.map(c => c._id === contactId ? updatedResponse.data : c));
      setSelectedContact(updatedResponse.data);
      // Refresh stats
      const statsResponse = await api.get('/admin/stats');
      setStats(statsResponse.data);
    } catch (err) {
      console.error('Error resolving contact:', err);
      setError('Failed to resolve contact');
    }
  };

  const handleDeleteContact = async (contactId) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;

    try {
      await api.delete(`/admin/contacts/${contactId}`);
      setContacts(contacts.filter(c => c._id !== contactId));
      setSelectedContact(null);
      // Refresh stats
      const statsResponse = await api.get('/admin/stats');
      setStats(statsResponse.data);
    } catch (err) {
      console.error('Error deleting contact:', err);
      setError('Failed to delete contact');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B5E3C]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div className="fx-page space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[#8B5E3C] mb-2">Admin Dashboard</h1>
        <p className="text-[#6E6257]">Manage users, view contacts, and monitor platform statistics</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-[#D9B99B]">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === 'overview'
              ? 'border-b-2 border-[#8B5E3C] text-[#8B5E3C]'
              : 'text-[#6E6257]'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === 'users'
              ? 'border-b-2 border-[#8B5E3C] text-[#8B5E3C]'
              : 'text-[#6E6257]'
          }`}
        >
          Users
        </button>
        <button
          onClick={() => setActiveTab('contacts')}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === 'contacts'
              ? 'border-b-2 border-[#8B5E3C] text-[#8B5E3C]'
              : 'text-[#6E6257]'
          }`}
        >
          Contact Messages ({stats?.unreadContacts || 0})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && stats && (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="fx-card">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-[#8B5E3C]" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-[#6E6257]">Total Users</p>
                  <p className="text-2xl font-bold text-[#8B5E3C]">{stats.totalUsers}</p>
                </div>
              </div>
            </div>

            <div className="fx-card">
              <div className="flex items-center">
                <UserCheck className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-[#6E6257]">Regular Users</p>
                  <p className="text-2xl font-bold text-[#8B5E3C]">{stats.regularUsers}</p>
                </div>
              </div>
            </div>

            <div className="fx-card">
              <div className="flex items-center">
                <UserX className="h-8 w-8 text-[#D9B99B]" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-[#6E6257]">Admin Users</p>
                  <p className="text-2xl font-bold text-[#8B5E3C]">{stats.adminUsers}</p>
                </div>
              </div>
            </div>

            <div className="fx-card">
              <div className="flex items-center">
                <Mail className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-[#6E6257]">Total Contacts</p>
                  <p className="text-2xl font-bold text-[#8B5E3C]">{stats.totalContacts}</p>
                </div>
              </div>
            </div>

            <div className="fx-card">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-[#6E6257]">Unread Messages</p>
                  <p className="text-2xl font-bold text-[#8B5E3C]">{stats.unreadContacts}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="fx-section rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-[#D9B99B]">
            <h2 className="text-xl font-semibold text-[#8B5E3C]">User Management</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E8DCC8]">
              <thead className="bg-[#F5E9DD]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#8B5E3C] uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#8B5E3C] uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#8B5E3C] uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#8B5E3C] uppercase tracking-wider">
                    Streak
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#8B5E3C] uppercase tracking-wider">
                    Joined
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#8B5E3C] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#E8DCC8]">
                {users.map((user) => (
                  <tr key={user._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-[#2B2620]">{user.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-[#6E6257]">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.role === 'admin'
                          ? 'bg-[#D9B99B] text-white'
                          : 'bg-[#E8DCC8] text-[#8B5E3C]'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {user.streak || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                        disabled={user.role === 'admin'}
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Contacts Tab */}
      {activeTab === 'contacts' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Messages ({contacts.length})</h2>
            </div>
            <div className="overflow-y-auto max-h-96">
              {contacts.length === 0 ? (
                <div className="p-6 text-center text-gray-500 dark:text-gray-300">
                  No messages yet
                </div>
              ) : (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {contacts.map((contact) => (
                    <button
                      key={contact._id}
                      onClick={() => setSelectedContact(contact)}
                      className={`w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-l-4 ${
                        selectedContact?._id === contact._id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                      } ${
                        contact.status === 'unread' ? 'border-orange-500' : 
                        contact.status === 'resolved' ? 'border-green-500' : 
                        'border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 dark:text-white text-sm">{contact.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{contact.subject}</p>
                        </div>
                        <div className="flex items-center space-x-2 ml-2">
                          <span className={`text-xs px-2 py-1 rounded font-semibold ${
                            contact.status === 'unread' ? 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200' :
                            contact.status === 'resolved' ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' :
                            'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                          }`}>
                            {contact.status}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedContact ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedContact.subject}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{selectedContact.name} ({selectedContact.email})</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {new Date(selectedContact.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleMarkAsRead(selectedContact._id)}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        selectedContact.status === 'unread'
                          ? 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-800'
                          : 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800'
                      }`}
                    >
                      {selectedContact.status === 'unread' ? 'Mark as Read' : 'Mark as Unread'}
                    </button>
                    <button
                      onClick={() => handleResolveContact(selectedContact._id)}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        selectedContact.status === 'resolved'
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                          : 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800'
                      }`}
                      disabled={selectedContact.status === 'resolved'}
                    >
                      Resolve
                    </button>
                    <button
                      onClick={() => handleDeleteContact(selectedContact._id)}
                      className="px-3 py-2 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-800 transition-colors text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{selectedContact.message}</p>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex items-center justify-center h-96">
                <p className="text-gray-500 dark:text-gray-300">Select a message to view details</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

import { useState, useEffect } from 'react';
import { Search, UserCheck, UserX, Loader, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../config/api';
import PageBackground from '../../components/PageBackground';
import { IconBox } from '../../components/Icon';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter, statusFilter]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/users?limit=100');
      if (response.data.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
      alert('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = [...users];

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (roleFilter !== 'all') {
      filtered = filtered.filter((user) => user.role === roleFilter);
    }

    if (statusFilter !== 'all') {
      const wantActive = statusFilter === 'active';
      filtered = filtered.filter((user) => !!user.isActive === wantActive);
    }

    setFilteredUsers(filtered);
  };

  // Backend expects { isActive: boolean } — user suspension/activation
  const handleUpdateStatus = async (userId, makeActive) => {
    if (!confirm(`Are you sure you want to ${makeActive ? 'activate' : 'suspend'} this user?`)) {
      return;
    }

    try {
      const response = await api.put(`/admin/users/${userId}/status`, {
        isActive: makeActive
      });

      if (response.data.success) {
        alert(`User ${makeActive ? 'activated' : 'suspended'} successfully`);
        fetchUsers();
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update user status');
    }
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: 'bg-violet-100 text-violet-800',
      farmer: 'bg-green-100 text-green-800',
      customer: 'bg-blue-100 text-blue-800',
      retailer: 'bg-amber-100 text-amber-800'
    };
    return colors[role] || 'bg-sage text-forest';
  };

  if (loading) {
    return (
      <PageBackground page="ADMIN_USERS">
        <div className="natural-container py-16 flex items-center justify-center">
          <Loader className="w-12 h-12 text-forest animate-spin" />
        </div>
      </PageBackground>
    );
  }

  return (
    <PageBackground page="ADMIN_USERS">
      <div className="natural-container py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <IconBox name="customers" variant="forest" size="lg" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary font-display">User Management</h1>
            <p className="text-text-secondary">{users.length} registered users</p>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="glass-form p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-text-muted w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field-glass pl-11"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input-field-glass"
            >
              <option value="all">All Roles</option>
              <option value="customer">Customer</option>
              <option value="farmer">Farmer</option>
              <option value="retailer">Retailer</option>
              <option value="admin">Admin</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field-glass"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Suspended</option>
            </select>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-text-secondary font-medium">
              Showing {filteredUsers.length} of {users.length} users
            </p>
          </div>
        </div>

        {/* Users Table */}
        <div className="glass-card !p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-sage/60">
              <thead className="bg-sage-soft/70">
                <tr>
                  {['User', 'Role', 'Status', 'Joined', 'Actions'].map((h) => (
                    <th key={h} className="px-6 py-3.5 text-left text-xs font-bold text-text-secondary uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sage/50">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-16 text-center">
                      <IconBox name="customers" variant="sage" size="xl" className="mx-auto mb-4" />
                      <p className="text-text-secondary font-medium">No users match your filters</p>
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-sage-soft/40 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sage to-sage-soft flex items-center justify-center text-forest font-bold text-sm shrink-0">
                            {user.name?.charAt(0)?.toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-text-primary truncate">{user.name}</p>
                            <p className="text-xs text-text-secondary truncate">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getRoleBadgeColor(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          user.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${user.isActive ? 'bg-green-500' : 'bg-red-500'}`} />
                          {user.isActive ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-text-secondary whitespace-nowrap">
                        {new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4">
                        {user.role !== 'admin' && (
                          user.isActive ? (
                            <button
                              onClick={() => handleUpdateStatus(user._id, false)}
                              className="glass-light-strong p-2.5 rounded-xl text-red-600 hover:scale-110 transition-all"
                              title="Suspend user"
                            >
                              <UserX className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUpdateStatus(user._id, true)}
                              className="glass-light-strong p-2.5 rounded-xl text-green-600 hover:scale-110 transition-all"
                              title="Activate user"
                            >
                              <UserCheck className="w-4 h-4" />
                            </button>
                          )
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageBackground>
  );
};

export default ManageUsers;

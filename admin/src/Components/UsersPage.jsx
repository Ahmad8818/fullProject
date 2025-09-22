import React, { useState } from 'react'
import {Paper,Table, Avatar, Checkbox, InputAdornment, TableCell, TableContainer, TableHead, TableRow, TextField, TableBody, Button, TablePagination } from '@mui/material';

import PhoneIcon from '@mui/icons-material/Phone';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { SearchIcon, } from 'lucide-react';
const UsersPage = () => {
     const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');

  const users = [
    { id: 1, name: 'Andar ki Awaaz', phone: '9198*******', created: '2025-08-03' },
    { id: 2, name: 'Danjat Ajat', phone: '9198*******', created: '2025-08-03' },
    { id: 3, name: 'Minh Vô', phone: '9198*******', created: '2025-08-03' },
    { id: 4, name: 'testing', phone: '9198*******', created: '2025-08-02' },
    { id: 5, name: 'Trigo', phone: '9198*******', created: '2025-08-02' },
    { id: 6, name: 'Mr Khan', phone: '9198*******', created: '2025-08-02' },
    { id: 7, name: 'Vansh Jaiswal', phone: '9198*******', created: '2025-08-02' },
    { id: 8, name: 'User1', phone: '9198*******', created: '2025-08-01' },
    { id: 9, name: 'User2', phone: '9198*******', created: '2025-08-01' },
    { id: 10, name: 'User3', phone: '9198*******', created: '2025-08-01' },
  ];

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDeleteUser = (userId) => {
    console.log(`Deleting user with ID: ${userId}`);
    // Implement delete logic here
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.phone.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
     <section className="bg-white shadow-md !p-6 rounded-lg">
      <div className="flex justify-between items-center !mb-6">
        <h3 className="text-2xl font-semibold text-gray-800">Users List</h3>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search here..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            sx: { borderRadius: '8px' },
          }}
        />
      </div>

      <TableContainer component={Paper} sx={{ borderRadius: '8px', boxShadow: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="user table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', bgcolor: 'rgb(243 244 246)', color: 'rgb(75 85 99)' }}>
                <Checkbox size="small" />
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', bgcolor: 'rgb(243 244 246)', color: 'rgb(75 85 99)' }}>USER</TableCell>
              <TableCell sx={{ fontWeight: 'bold', bgcolor: 'rgb(243 244 246)', color: 'rgb(75 85 99)' }}>USER PHONE NO</TableCell>
              <TableCell sx={{ fontWeight: 'bold', bgcolor: 'rgb(243 244 246)', color: 'rgb(75 85 99)' }}>CREATED</TableCell>
              <TableCell sx={{ fontWeight: 'bold', bgcolor: 'rgb(243 244 246)', color: 'rgb(75 85 99)' }}>ACTION</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <Checkbox size="small" />
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    <Avatar sx={{ bgcolor: 'rgb(59 130 246)', width: 40, height: 40, mr: 2 }}>
                      {user.name[0]}
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-500">*******</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    <PhoneIcon fontSize="small" sx={{ mr: 1 }} />
                    <span className="text-gray-900">{user.phone}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    <CalendarTodayIcon fontSize="small" sx={{ mr: 1 }} />
                    <span className="text-gray-900">{user.created}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    sx={{ textTransform: 'none', borderRadius: '8px' }}
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    DELETE
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredUsers.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
      />
    </section>
  )
}

export default UsersPage
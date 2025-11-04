
import React, { useEffect, useState } from 'react';
import {
  Paper, Table, Avatar, Checkbox, InputAdornment, TableCell, TableContainer,
  TableHead, TableRow, TextField, TableBody, Button, TablePagination
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { SearchIcon } from 'lucide-react';
import { deleteAllData, deleteData, getData } from '../utils/api';
import CircularProgress from '@mui/material/CircularProgress';

const UsersPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [allUser, setAllUser] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);  
const [loading, setLoading] = useState(false);

// debounce the search
useEffect(() => {
  const handler = setTimeout(() => {
    setDebouncedSearch(searchQuery);
  }, 400); // delay: 400ms 

  return () => {
    clearTimeout(handler); // cleanup on every new keystroke
  };
}, [searchQuery]);

  //  Fetch all users
  // const getAlluser = async () => {
  //   try {
  //     setLoading(true);
  //     const res = await getData('/api/user/getAllUser');
  //     setAllUser(res?.user || []);
  //   } catch (error) {
  //     console.error('Error fetching users:', error);
  //   }
  // };
const getAlluser = async () => {
  try {
    setLoading(true);
    const res = await getData('/api/user/getAllUser');
    setAllUser(res?.user || []);
  } catch (error) {
    console.error('Error fetching users:', error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    getAlluser();
  }, []);

  //  Search filter
  const filteredUsers = allUser.filter((user) => {
  const name = user?.name?.toLowerCase() || '';
  const mobile = String(user?.mobile || '').toLowerCase();

  return (
    name.includes(debouncedSearch.toLowerCase()) ||
    mobile.includes(debouncedSearch.toLowerCase())
  );
});



  //  Single delete
  // const deleteSingleUser = async (id) => {
  //   if (!window.confirm("Are you sure you want to delete this user?")) return;
  //   await deleteData(`/api/user/${id}`);
  //   getAlluser();
  // };
  const deleteSingleUser = async (id) => {
  if (!window.confirm("Are you sure you want to delete this user?")) return;
  setLoading(true);
  try {
    await deleteData(`/api/user/${id}`);
    await getAlluser();
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};


  //  all delete
  // const handleDeleteAll = async () => {
  //   if (selectedIds.length === 0) {
  //     alert("No users selected");
  //     return;
  //   }

  //   if (!window.confirm(`Delete ${selectedIds.length} user(s)?`)) return;

  //   try {
  //     await deleteAllData(`/api/user/deleteAllUsers`, { ids: selectedIds });
  //     getAlluser();
  //     setSelectedIds([]);
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };
const handleDeleteAll = async () => {
  if (selectedIds.length === 0) {
    alert("No users selected");
    return;
  }

  if (!window.confirm(`Delete ${selectedIds.length} user(s)?`)) return;

  setLoading(true);
  try {
    await deleteAllData(`/api/user/deleteAllUsers`, { ids: selectedIds });
    await getAlluser();
    setSelectedIds([]);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  //   Handle single checkbox toggle
  const handleCheckboxChange = (userId) => {
    setSelectedIds((prevSelected) =>
      prevSelected.includes(userId)
        ? prevSelected.filter((id) => id !== userId)
        : [...prevSelected, userId]
    );
  };

  //   Handle "Select All" checkbox
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const ids = filteredUsers.map((u) => u._id);
      setSelectedIds(ids);
    } else {
      setSelectedIds([]);
    }
  };

//   return (
//     <section className="bg-white shadow-md p-6 rounded-lg">
//       {/*   Header with conditional Delete button */}
//       <div className="flex justify-between items-center mb-6">
//         <div className="flex items-center gap-3">
//           <h3 className="text-2xl font-semibold text-gray-800">Users List</h3>
//           {selectedIds.length > 0 && (
//             <Button
//               variant="contained"
//               color="error"
//               size="small"
//               onClick={handleDeleteAll}
//               sx={{ borderRadius: '8px', textTransform: 'none' }}
//             >
//               Delete Selected ({selectedIds.length})
//             </Button>
//           )}
//         </div>

//         <TextField
//           variant="outlined"
//           size="small"
//           placeholder="Search here..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon />
//               </InputAdornment>
//             ),
//             sx: { borderRadius: '8px' },
//           }}
//         />
//       </div>

//       {/*  Table */}
//       {loading ? (
//   <div className="flex justify-center items-center py-10">
//     <CircularProgress color='inherit' />
//   </div> 
// ) : (
//   <>
//     <TableContainer component={Paper} sx={{ borderRadius: '8px', boxShadow: 3 }}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>
//                 <Checkbox
//                   size="small"
//                   checked={
//                     filteredUsers.length > 0 &&
//                     selectedIds.length === filteredUsers.length
//                   }
//                   indeterminate={
//                     selectedIds.length > 0 &&
//                     selectedIds.length < filteredUsers.length
//                   }
//                   onChange={handleSelectAll}
//                 />
//               </TableCell>
//               <TableCell><b>USER</b></TableCell>
//               <TableCell><b>USER PHONE NO</b></TableCell>
//               <TableCell><b>CREATED</b></TableCell>
//               <TableCell><b>ACTION</b></TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredUsers
//               .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map((user) => (
//                 <TableRow key={user._id}>
//                   <TableCell>
//                     <Checkbox
//                       size="small"
//                       checked={selectedIds.includes(user._id)}
//                       onChange={() => handleCheckboxChange(user._id)}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <div cla className="flex items-center">
//                       {
//                         user?.avatar !== "" ?
//                       <img className='!mr-2 rounded-full h-11  ' src={user?.avatar} alt="userImages" />
//                       :
//                        <Avatar sx={{ bgcolor: 'rgb(59 130 246)', mr: 2 }}>
//                         {user.name?.[0]?.toUpperCase()}

//                       </Avatar> 
//                       }

                      
//                       <div>
//                         <p className="font-semibold text-gray-900">{user.name}</p>
//                       </div>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center">
//                       <PhoneIcon fontSize="small" sx={{ mr: 1 }} />
                      
//                       <span>{user.mobile}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center">
//                       <CalendarTodayIcon fontSize="small" sx={{ mr: 1 }} />
//                       <span>{new Date(user.createdAt).toLocaleDateString()}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <Button
//                       variant="contained"
//                       color="error"
//                       size="small"
//                       sx={{ borderRadius: '8px' }}
//                       onClick={() => deleteSingleUser(user._id)}
//                     >
//                       DELETE
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//   </>
// )}

     

//       {/*   Pagination */}
//       <TablePagination
//         rowsPerPageOptions={[5, 10, 25]}
//         component="div"
//         count={filteredUsers.length}
//         rowsPerPage={rowsPerPage}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value, 10))}
//       />
//     </section>
//   );

return (
    <section className="bg-white shadow-md p-6 rounded-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 sm:items-center mb-6">
        <div className="flex items-center gap-3">
          <h3 className="text-2xl font-semibold text-gray-800">Users List</h3>

          {selectedIds.length > 0 && (
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={handleDeleteAll}
              sx={{ borderRadius: "8px", textTransform: "none" }}
            >
              Delete Selected ({selectedIds.length})
            </Button>
          )}
        </div>

        {/* Search Bar */}
        <div className="w-full sm:w-auto">
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              sx: { borderRadius: "8px" },
            }}
            fullWidth
          />
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center py-10">
          <CircularProgress color="inherit" />
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto">
            <TableContainer
              component={Paper}
              sx={{ borderRadius: "8px", boxShadow: 3, minWidth: 800 }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Checkbox
                        size="small"
                        checked={
                          filteredUsers.length > 0 &&
                          selectedIds.length === filteredUsers.length
                        }
                        indeterminate={
                          selectedIds.length > 0 &&
                          selectedIds.length < filteredUsers.length
                        }
                        onChange={handleSelectAll}
                      />
                    </TableCell>
                    <TableCell><b>USER</b></TableCell>
                    <TableCell><b>PHONE</b></TableCell>
                    <TableCell><b>CREATED</b></TableCell>
                    <TableCell><b>ACTION</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredUsers
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((user) => (
                      <TableRow key={user._id}>
                        {/* Checkbox */}
                        <TableCell>
                          <Checkbox
                            size="small"
                            checked={selectedIds.includes(user._id)}
                            onChange={() => handleCheckboxChange(user._id)}
                          />
                        </TableCell>

                        {/* User Info */}
                        <TableCell>
                          <div className="flex items-center">
                            {user?.avatar ? (
                              <img
                                className="mr-2 rounded-full h-11 w-11 object-cover"
                                src={user.avatar}
                                alt="User Avatar"
                              />
                            ) : (
                              <Avatar
                                sx={{
                                  bgcolor: "rgb(59 130 246)",
                                  width: 44,
                                  height: 44,
                                  mr: 2,
                                }}
                              >
                                {user.name?.[0]?.toUpperCase()}
                              </Avatar>
                            )}
                            <p className="font-semibold text-gray-900">
                              {user.name}
                            </p>
                          </div>
                        </TableCell>

                        {/* Phone */}
                        <TableCell>
                          <div className="flex items-center text-gray-700">
                            <PhoneIcon fontSize="small" sx={{ mr: 1 }} />
                            <span>{user.mobile}</span>
                          </div>
                        </TableCell>

                        {/* Created Date */}
                        <TableCell>
                          <div className="flex items-center text-gray-700">
                            <CalendarTodayIcon fontSize="small" sx={{ mr: 1 }} />
                            <span>
                              {new Date(user.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </TableCell>

                        {/* Delete Button */}
                        <TableCell>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            sx={{ borderRadius: "8px", textTransform: "none" }}
                            onClick={() => deleteSingleUser(user._id)}
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </>
      )}

      {/* Pagination */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredUsers.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) =>
          setRowsPerPage(parseInt(e.target.value, 10))
        }
      />
    </section>
  );
};

export default UsersPage;


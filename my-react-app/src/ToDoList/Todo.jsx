import React, { useState, useEffect } from "react";
import {
  Input,
  Button,
  Grid,
  InputAdornment,
  FormHelperText,
  TextField,
} from "@mui/material";
import Textarea from "@mui/joy/Textarea";
import {
  Title as TitleIcon,
  Description as DescriptionIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Add as AddIcon,
  Add,
} from "@mui/icons-material";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";
const Todo = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState({
    titleError: "",
    descError: "",
  });
  const [todoState, setTodoState] = useState({
    editIndex: null,
    expandIndex: null,
    delIndex: null,
  });
  const [isHovered, setIsHovered] = useState(null);
  const [existingTodo, setExistingTodo] = useState(null);
  const [Edit, setIEdit] = useState(false);
  const [open, setOpen] = useState(false);
  const [delopen, setdelOpen] = useState(false);
  const handleChange = (statusInd, Val) => {
    const newArr = todos.map((todo, ind) =>
      ind === statusInd ? { ...todo, status: Val } : todo
    );
    setTodos(newArr);
    console.log(todos);
  };
  const handleTitle = (e) => {
    console.log(formData);
    console.log(e.target.value);
    setFormData({ ...formData, title: e.target.value });
    if (e.target.value.trim() !== "") setError({ ...error, titleError: "" });
  };
  const handleDescription = (e) => {
    console.log(formData);
    console.log(e.target.value);
    setFormData({ ...formData, description: e.target.value });
    if (e.target.value.trim() !== "") setError({ ...error, descError: "" });
  };
  const handleAdd = () => {
    console.log(formData);
    let hasError = false;
    let newError = { titleError: "", descError: "" };
    if (!formData.title) {
      console.log("hello");
      newError.titleError = "Title is required";
      hasError = true;
    }

    if (!formData.description) {
      newError.descError = "Description is required";
      hasError = true;
    }
    if (hasError) {
      setError(newError);
      return;
    }
    const obj = {
      title: formData.title,
      description: formData.description,
      status: "Todo",
    };
    console.log(obj);
    console.log(todos);
    let updatedarr;
    const newtodo = todos[todos.length - 1]?.title;
    console.log(todos);
    console.log(newtodo);
    const duplicates = todos.find((todo) => todo.title === formData.title);
    console.log(duplicates);
    if (Edit) {
      console.log(todoState.editIndex);
      updatedarr = [...todos];
      console.log(updatedarr);
      console.log(updatedarr);
      updatedarr[todoState.editIndex] = obj;
      setTodos(updatedarr);
      console.log(updatedarr);
      console.log(todos);
      setIEdit(false);
    } else if (duplicates) {
      console.log("hello");
      setExistingTodo(duplicates);
      setOpen(true);
      return;
    } else {
      setTodos((prevTodos) => [...prevTodos, obj]);
    }
    console.log(todos);
    setFormData({ title: "", description: "" });
    setError({ titleError: "", descError: "" });
  };

  const handleDelete = (deleteindex) => {
    console.log(deleteindex);
    console.log("hello");
    if (deleteindex !== undefined) {
      setdelOpen(true);
      setTodoState((prev) => ({
        ...prev,
        delIndex: deleteindex,
      }));
    }
  };
  const handlePopdel = () => {
    const newarr = todos.filter((val, ind) => ind != todoState.delIndex);
    setTodos(newarr);
    setdelOpen(false);
  };
  const handleEdit = (editindex) => {
    setIEdit(true);
    setTodoState((prev) => ({
      ...prev,
      editIndex: editindex,
    }));
    setFormData({
      title: todos[editindex].title,
      description: todos[editindex].description,
    });
  };

  const handleExpand = (expindex) => {
    setTodoState(todoState.expandIndex === expindex ? null : expindex);
  };
  const handleClose = () => setOpen(false);
  const handledelClose = () => setdelOpen(false);
  const handlepopEdit = () => {
    const index = todos.findIndex((todo) => todo.title === existingTodo.title);

    if (index !== -1) {
      setIEdit(true);
      setTodoState((prev) => ({
        ...prev,
        editIndex: index,
      }));
      setOpen(false);
    }
  };
  return (
    <>
      <div style={{}}>
        <Grid container spacing={2} justifyContent="center" alignItems="center">
          <Grid item xs={12} sm={6}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                border: "1px solid black",
                width: "400px",
                height: "250px",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "10px",
                backgroundColor: "#E6D8C3",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <TextField
                  label="Enter Title"
                  variant="outlined"
                  value={formData.title}
                  onChange={handleTitle}
                  sx={{
                    width: 300,
                    backgroundColor: "#fff",
                    "& .MuiInputBase-root": {
                      height: 50,
                    },
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <TitleIcon />
                      </InputAdornment>
                    ),
                  }}
                />
                <FormHelperText
                  error
                  style={{
                    visibility: error.titleError ? "visible" : "hidden",
                    minHeight: "20px",
                  }}
                >
                  {error.titleError ? error.titleError : ""}
                </FormHelperText>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <Textarea
                  placeholder="Enter Description"
                  variant="outlined"
                  minRows={3}
                  value={formData.description}
                  onChange={handleDescription}
                  sx={{
                    width: 300,
                    height: 80,
                    overflow: "auto",
                    resize: "none",
                  }}
                />
                <FormHelperText
                  error
                  style={{
                    visibility: error.descError ? "visible" : "hidden",
                    minHeight: "20px",
                  }}
                >
                  {error.descError ? error.descError : ""}
                </FormHelperText>
              </div>
              {/* popedit?handleupdate: */}
              <Button
                variant="contained"
                startIcon={Edit && <AddIcon color="black" />}
                sx={{ height: "30px", width: "100px", marginTop: "15px" }}
                onClick={handleAdd}
              >
                {Edit ? "Update" : "Add"}
              </Button>
            </div>
          </Grid>
          <Grid item xs={12} sm={6}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                border: "1px solid black",
                width: "400px",
                height: "250px",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "10px",
                backgroundColor: "#E6D8C3",
              }}
            >
              <p>
                Completed:{" "}
                {todos.filter((task) => task.status === "Completed").length}
              </p>
              <p>
                In Progress:{" "}
                {todos.filter((task) => task.status === "Progress").length}
              </p>
              <p>
                To Do: {todos.filter((task) => task.status === "Todo").length}
              </p>
            </div>
          </Grid>
        </Grid>
      </div>
      <div style={{ marginTop: "20px" }}>
        <Grid
          container
          rowSpacing={2}
          columnSpacing={5}
          justifyContent="center"
        >
          {todos.map((val, ind) => (
            <Grid item xs={12} sm={6} md={4} key={ind}>
              <div
                onMouseEnter={() => setIsHovered(ind)}
                onMouseLeave={() => setIsHovered(null)}
                style={{
                  border: "1px solid black",
                  backgroundColor:
                    (val.status == "Todo" && "#FFA4A4") ||
                    (val.status == "Progress" && "#FFBDBD") ||
                    (val.status == "Completed" && "#BADFDB"),
                  borderRadius: "5px",
                  padding: "10px",
                  minHeight: "100%",
                  width: "250px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                  boxSizing: "border-box",
                  transition: "all 0.3 ease",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "end",
                  }}
                >
                  <span>Status:</span>
                  <FormControl variant="standard">
                    <Select
                      value={val.status}
                      IconComponent={KeyboardArrowDownIcon}
                      sx={{
                        border: "none",
                        "&:before,&:after": {
                          border: "none",
                        },
                      }}
                      onChange={(e) => handleChange(ind, e.target.value)}
                    >
                      <MenuItem value="Todo">Todo</MenuItem>
                      <MenuItem value="Progress">In Progress</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                    </Select>
                  </FormControl>
                </div>

                <div
                  style={{
                    opacity: isHovered === ind ? 0.4 : 1,
                    transition: "opacity 0.3s ease",
                    overflowY: isHovered == ind && "auto",
                    height: "100px",
                    // overflow:"auto"
                  }}
                >
                  <p
                    style={{
                      textDecoration:
                        val.status == "Completed" ? "line-through" : "none",
                    }}
                  >
                    <strong>Title:</strong>
                    <span style={{ color: "white" }}>{val.title}</span>
                  </p>
                  {/* style={{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}} */}
                  <p
                    style={{
                      cursor: "pointer",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitBoxOrient: "vertical",
                      WebkitLineClamp:
                        todoState.expandIndex === ind ? "unset" : 2,
                      textDecoration:
                        val.status == "Completed" ? "line-through" : "none",
                    }}
                    onClick={() => handleExpand(ind)}
                  >
                    <strong>Description:</strong>
                    <span style={{ color: "white" }}>{val.description}</span>
                  </p>
                </div>
                {isHovered === ind && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      position: "absolute",
                      bottom: "10px",
                      left: "50%",
                      transform: "translateX(-60%)",
                      // transform:isHovered===ind ? "translateY(-50px)":"translateY(20px)",opacity:isHovered===ind ? 1:0,transition:"all 0.1 ease"
                    }}
                  >
                    <Button onClick={() => handleEdit(ind)}>
                      <EditIcon />
                    </Button>
                    <Button onClick={() => handleDelete(ind)}>
                      <DeleteIcon color="error" />
                    </Button>
                  </div>
                )}
              </div>
            </Grid>
          ))}
        </Grid>
      </div>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ display: "flex", gap: "30px" }}>
          Todo Already Exists <CloseIcon onClick={handleClose} />
        </DialogTitle>
        <DialogContent>
          <Typography>
            <strong>Title:</strong> {existingTodo?.title}
          </Typography>
          <Typography>
            <strong>Description:</strong> {existingTodo?.description}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handlepopEdit} variant="contained">
            Edit
          </Button>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={delopen} onClose={handledelClose}>
        <DialogTitle sx={{ display: "flex", gap: "30px" }}>
          Are you sure you want to delete this?{" "}
          <CloseIcon onClick={handledelClose} />{" "}
        </DialogTitle>
        <DialogActions>
          <Button onClick={handlePopdel} variant="contained">
            Yes
          </Button>
          <Button onClick={handledelClose} varaint="contained">
            No
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
export default Todo;

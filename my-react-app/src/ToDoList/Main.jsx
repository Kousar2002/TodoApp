// import React from "react";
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
import Todos from "./Todos.jsx";
import Items from "./Items.jsx";
import Status from "./Status.jsx";
import MyDialog from "./Dailog.jsx";
import Piechart from "./Piechart.jsx";
const Main = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category:"",
    status:""
    // status:"Todo"
  
  });
  const [todos, setTodos] = useState([]);
  const [newtodo,setNewTodo]=useState([]);
  const [savedtodo,setSavedTodo]=useState([]);
  const [categerioes,setCategerioes]=useState([
    "Personal",
  "Professional",
  "Entertainment",
  "Add"
  ]);
  const [category,setCategory]=useState("");
  const [error, setError] = useState({
    titleError: "",
    descError: "",
    catError:"",
  });
  const [todoState, setTodoState] = useState({
    editIndex: null,
    expandIndex: null,
    delIndex: null,
  });
  const [status,setStatus]=useState("");
  const [isHovered, setIsHovered] = useState(null);
  const [existingTodo, setExistingTodo] = useState(null);
  const [Edit, setIEdit] = useState(false);
  const [open, setOpen] = useState(false);
  const [delopen, setdelOpen] = useState(false);
  const [catopen,setcatOpen]=useState(false);
  const [finalcat,setFinalCat]=useState("");
  const [newCatError,setnewCatError]=useState("");
  useEffect(() => {
    // setOpen(
    //   'krish'
    // )
    const savedTodos = localStorage.getItem("todos");
    const savedCategories=localStorage.getItem("categories");
    console.log(savedTodos);
    if (savedTodos) {
      const newarr=JSON.parse(savedTodos)
      // const update=newarr.filter((val,ind)=>val.status!=="Completed")
      setTodos(newarr)
    }
    if(savedCategories){
      setCategerioes(JSON.parse(savedCategories))
    }
  }, []);
  console.log(todos);


  const handleChange = (statusInd, Val) => {
    const newArr = todos.map((todo, ind) =>
      ind === statusInd ? { ...todo, status: Val } : todo
    );
    console.log(Val);
    console.log("helllllllllllll")
    console.log(newArr);
    // setStatus(Val);
    setTodos(newArr);
    // setFormData({...formData,status:e.target.value})
    localStorage.setItem("todos", JSON.stringify(newArr));
    console.log(todos);
  };
  const handleToChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (value.trim() !== "") {
      if (name == "title") {
        setError({ ...error, titleError: "" });
      }
      if (name == "description") {
        setError({ ...error, descError: "" });
      }
    }
  };
  const handleAdd = () => {
    console.log(formData);
    let hasError = false;
    let newError = { titleError: "", descError: "",catError:""};
    if (!formData.title) {
      console.log("hello");
      newError.titleError = "Title is required";
      hasError = true;
    }

    if (!formData.description) {
      newError.descError = "Description is required";
      hasError = true;
    }
    if(!category){
      newError.catError="select a category"
      hasError=true;
    }
    if (hasError) {
      setError(newError);
      return;
    }
    console.log(finalcat);
    const obj = {
      title: formData.title,
      description: formData.description,
      status: status?status:"Todo",
      category:finalcat?finalcat:category
    };
    
    console.log(obj);
    console.log(todos);
    let updatedarr;
    const newtodo = todos[todos.length - 1]?.title;
    console.log(todos);
    console.log(newtodo);
    const duplicates = todos.find((todo) => todo.title === formData.title);
    setExistingTodo(duplicates);
    console.log(duplicates);
    if (Edit) {
      console.log(todoState.editIndex);
      updatedarr = [...todos];
      console.log(updatedarr);
      console.log(updatedarr);
      updatedarr[todoState.editIndex] = obj;
      setTodos(updatedarr);
      localStorage.setItem("todos", JSON.stringify(updatedarr))
      console.log(updatedarr);
      console.log(todos);
      setIEdit(false);
    } else if (duplicates) {
      console.log(duplicates);
      console.log("hello");
      // setExistingTodo(duplicates);
      setOpen(true);
      return;
    } else {
      const updatedTodos=[...todos,obj];
      setTodos(updatedTodos);
      localStorage.setItem("todos",JSON.stringify(updatedTodos))
      // setNewTodo(obj);
      // setTodos((prevTodos) => [...prevTodos, obj]);
      // setTodos([...todos,newtodo]);
      // const existingtodos = JSON.parse(localStorage.getItem("todos")) || [];
      // localStorage.setItem("todos", JSON.stringify([...existingtodos, newTodo]));

    }
    console.log(todos);
    console.log(existingTodo);
    setFormData({ title: "", description: "" });
    setError({ titleError: "", descError: "" ,catError:""});
    setCategory("")
  };

  const handleDelete = (deleteindex) => {
    console.log(deleteindex);
    console.log("hello");
     console.log(todos);
    if (deleteindex !== undefined) {
      setdelOpen(true);
      console.log(todos);
      // const del=todos.filter((item,index)=>index!=deleteindex);
      // console.log(del);
      // console.log(todos);
      // setTodos(del);
      setTodoState((prev) => ({
        ...prev,
        delIndex: deleteindex,
      }));
      // const del=todos.filter((item,index)=>index!=deleteindex);
      // console.log(del);
      // console.log(todos);
      // setTodos(del);
      // localStorage.setItem("todos", JSON.stringify(del))
    }
  };
  const handlePopdel = () => {
    const newarr = todos.filter((val, ind) => ind != todoState.delIndex);
    setTodos(newarr);
    localStorage.setItem("todos", JSON.stringify(newarr))
    setdelOpen(false);
  };
  const handleEdit = (editindex) => {
    setIEdit(true);
    console.log(formData);
    setTodoState((prev) => ({
      ...prev,
      editIndex: editindex,
    }));
    console.log(todos[editindex].category);
    setFormData({
      title: todos[editindex].title,
      description: todos[editindex].description,
      category:todos[editindex].category
    });
    setCategory(todos[editindex].category)
    console.log(todos);
    //  localStorage.setItem("todos", JSON.stringify(todos))
  };

  const handleExpand = (expindex) => {
    setTodoState(todoState.expandIndex === expindex ? null : expindex);
  };
  const handleClose = () => setOpen(false);
  const handledelClose = () => setdelOpen(false);
  const handlecatClose=()=>setcatOpen(false)
  const handlepopEdit = () => {
    const index = todos.findIndex((todo) => todo.title === existingTodo.title);
    console.log("ccccccccccccccccccc")
    console.log(existingTodo)
    if (index !== -1) {
      setIEdit(true);
      setTodoState((prev) => ({
        ...prev,
        editIndex: index,
      }));
      setFormData({
        title:existingTodo.title,
        description:existingTodo.description,
        category:existingTodo.category
      })
      setCategory(existingTodo.category)
      setOpen(false);
    }
  };
  const handleEnter=(e)=>{
    console.log(e.key);
    if(e.key==="Enter"){
        e.preventDefault();
        handleAdd();
    }
  }
  const handleChangeCatogery=(e)=>{
    console.log("dkfjldfksf")
     if(e.target.value.trim()!==""){
      console.log("*****************8")
      setnewCatError("")
      // setError({ ...error, catError: "" })
    }
    console.log(e.target.type);
    console.log(e.target.value)
    setCategory(e.target.value)

  }
  const handleCatogire=()=>{
    console.log("hello")
    console.log(catopen)
    console.log(category)
    setcatOpen(true)
    // if(catopen){
    //   setcatOpen(true)
    // }
  }
  const handleAddCategorie=()=>{
    console.log(category)
    const trimcate=category.trim()
    const duplicatecategory=categerioes?.find((val,ind)=>val.toLowerCase()==trimcate.toLowerCase())
    console.log(duplicatecategory)
    if(!trimcate){
      // setError((prev)=>({...prev,catError:"category cannot be empty"}))
      setnewCatError("category cannot be empty")
      return;
    }
    if(duplicatecategory){
      console.log("****")
      setnewCatError("Category already exists")
    // setError((prev) => ({ ...prev, catError: "Category already exists" }));
    return;
    }
    console.log(category)
    setFinalCat(category);
    // const filterarr=categerioes.filter((val,ind)=>val!=="Add");
    setCategerioes([...categerioes,category])
    const newcatearr=[...categerioes,category]
    console.log(newcatearr);
     localStorage.setItem("categrioes", JSON.stringify(newcatearr))
    setFormData({ ...formData, category:category });
    setcatOpen(false)
    // setCategerioes(category);
  }
  console.log(catopen,'catopen')
  return (
    <div>
      <Box sx={{textAlign:"center"}}>
        <h1>Todo App</h1>
      </Box>
      <Grid container spacing={2} justifyContent="center" alignItems="center">
        <Grid item xs={12} sm={6}>
          <Todos
            // todos={todos}
            // newCatError={newCatError}
            formData={formData}
            error={error}
            handleChange={handleToChange}
            handleAdd={handleAdd}
            Edit={Edit}
            handleEnter={handleEnter}
            categerioes={categerioes}
            handleCatogire={handleCatogire}
            category={category}
            handleChangeCatogery={handleChangeCatogery}
            
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Status todos={todos} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Piechart todos={todos}/>
        </Grid>
      </Grid>
      <Items
        todos={todos}
        formData={formData}
        status={status}
        isHovered={isHovered}
        setIsHovered={setIsHovered}
        handleChange={handleChange}
        todoState={todoState}
        handleExpand={handleExpand}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        handleCatogire={handleCatogire}
      />
      {/* <Dailog/> */}
      <MyDialog
        open={open}
        handleClose={handleClose}
        delopen={delopen}
        handledelClose={handledelClose}
        handlePopdel={handlePopdel}
        handlepopEdit={handlepopEdit}
        existingTodo={existingTodo}
        catopen={catopen}
        handlecatClose={handlecatClose}
        handleChangeCatogery={handleChangeCatogery}
        handleAddCategorie={handleAddCategorie}
        error={error}
         newCatError={newCatError}
      />
    </div>
  );
};
export default Main;

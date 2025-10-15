import React from "react";
import {
    FormControl,
    Select,
    MenuItem,
  Button,
  Grid,
  InputAdornment,
  FormHelperText,
  TextField,
  Box,
} from "@mui/material";
import Textarea from "@mui/joy/Textarea";
import { Title as TitleIcon, Add as AddIcon } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
const Todos = ({formData, error, handleChange, handleAdd, Edit,handleEnter ,categerioes,handleCatogire,category,handleChangeCatogery}) => {
  console.log(category);
  console.log(formData);
  console.log(formData.category);
  console.log(error);
  console.log(categerioes);
  const addarr=categerioes.filter((val,ind)=>val=="Add");
  console.log(addarr)
  // const newArr = categerioes.slice(0, -1); 
  // const removed = categerioes[categerioes.length - 1];
  // console.log(newArr);
  // console.log(removed);
  // const addarr=categerioes?.splice(categerioes.length-1,1);
  // console.log(addarr);
  // console.log(categerioes);
  return (
    // <div>

    <Box
      sx={{...styles.TodoBox}}
    >
      <Box sx={{...styles.InputBox}}>
        <TextField
          label="Enter Title"
          name="title"
          variant="outlined"
          value={formData.title}
          onChange={handleChange}
          onKeyDown={handleEnter}
          sx={{
            width: 300,
            backgroundColor: "#fff",
            "& .MuiInputBase-root": { height: 50 },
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
          {error.titleError || ""}
        </FormHelperText>
      </Box>

      {/* Description Input */}
      <Box sx={{...styles.InputBox}}>
        <Textarea
          placeholder="Enter Description"
          name="description"
          minRows={3}
          value={formData.description}
          onChange={handleChange}
          onKeyDown={handleEnter}
          sx={{
            width: 300,
            height: 80,
            overflowY: "auto",
            overflowX:"hidden",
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
          {error.descError || ""}
        </FormHelperText>
      </Box>
      <Box sx={{}}>
<FormControl
  variant="standard"
  sx={{
    minWidth: 200,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  }}
>
  <Select
    displayEmpty
    value={category}
    onChange={handleChangeCatogery}
      IconComponent={KeyboardArrowDownIcon}
    // label="Select Category"
          // name="Category"
          variant="outlined"
    sx={{
      flex: 1,
      fontSize: "0.9rem",
      backgroundColor: "#f9f9f9",
      borderRadius: "8px",
      paddingX: 1,
      "& .MuiSelect-select": {
        py: 1,
      },
    }}
  >
    <MenuItem disabled value="">
      <em>Select Category</em>
    </MenuItem>
   {categerioes?.map((val, i) =>
      val!=="Add"&&(<MenuItem key={i} value={val}>
          {val}
        </MenuItem>)
    )}
         <MenuItem>
             <Button
                variant="contained"
                 color="primary"
                 sx={{
                  height: 36,
                  borderRadius: "8px",
                   textTransform: "none",
                   fontSize: "0.85rem",
                   marginLeft:8
                 }}
                 onClick={handleCatogire}
               >
                 {addarr[0]}
             </Button>
         </MenuItem>
    
  </Select>
</FormControl>
 <FormHelperText
          error
          style={{
            visibility: error.catError ? "visible" : "hidden",
            minHeight: "20px",
          }}
        >
          {error.catError || ""}
        </FormHelperText>

          </Box>

      {/* Add/Update Button */}
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        sx={{ height: "30px", width: "100px", marginTop: "15px", }}
        onClick={handleAdd}
      >
        {Edit ? "Update" : "Add"}
      </Button>
    </Box>
  );
};
const styles = {
    TodoBox:{
       display: "flex",
        flexDirection: "column",
        border: "1px solid black",
        width: 400,
        height: 300,
       
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
        backgroundColor: "#E6D8C3",
        
    },
    InputBox:{
       display: "flex", flexDirection: "column"
    }
}
export default Todos;

import React from "react";
import {
  Input,
  Button,
  Grid,
  InputAdornment,
  FormHelperText,
  TextField,
} from "@mui/material";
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
const Items = ({
  todos,
  formData,
  status,
  isHovered,
  setIsHovered,
  handleChange,
  todoState,
  handleExpand,
  handleEdit,
  handleDelete,
}) => {
  console.log(todos);
  console.log(status);
  todos.map((val,ind)=>{
    console.log(val);
  })
  console.log(formData);
  return (

      <Grid container rowSpacing={2} columnSpacing={5} marginTop={8} justifyContent="center">
        {todos.map((val, ind) => (
          <Grid item xs={12} sm={6} md={4} key={ind}>
            <Box
              onMouseEnter={() => setIsHovered(ind)}
              onMouseLeave={() => setIsHovered(null)}
              sx={getItemBoxStyles(val.status)}
            >
              <Box
                sx={{...styles.DropDownBox}}
              >
                <Box component={'span'} >Status:</Box >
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
              </Box>

              <Box>
                <p style={getCatBoxStyles(val.status)}>
                  <strong>Category</strong>
                  <Box component={"span"} sx={{...styles.TitleAndDes}}>{val.category}</Box>
                </p>
                <p
                  style={getTitleBoxStyles(val.status)}
                >
                  <strong>Title:</strong>
                  <Box component={"span"} sx={{...styles.TitleAndDes}}>{val.title}</Box>
                </p>
                {/* style={{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}} */}
                <p
                  style={getDescBoxStyles(val.status,todoState.expandIndex,ind)}
                  onClick={() => handleExpand(ind)}
                >
                  <strong>Description:</strong>
                  <Box component={"span"} sx={{...styles.TitleAndDes}}>{val.description}</Box>
                </p>
                
              </Box>
              {isHovered === ind && (
                <Box
                  sx={ getIconsBoxStyles(isHovered,ind)}
                >     
                  <Button onClick={() => handleEdit(ind)}>
                    <EditIcon />
                  </Button>
                  <Button onClick={() => handleDelete(ind)}>
                    <DeleteIcon color="error" />
                  </Button>
                </Box>
              )}
            </Box>
          </Grid>
        ))}
      </Grid>

  );
};
const styles = {
    DropDownBox:{
        display: "flex",
        alignItems: "center",
        justifyContent: "end",
    },
    TitleAndDes:{
        color: "white"
    }
}
const getItemBoxStyles=(status)=>({
  border: "1px solid black",
  backgroundColor:
    status === "Todo"
      ? "#FFA4A4"
      : status === "Progress"
      ? "#FFBDBD"
      : status === "Completed"
      ? "#BADFDB"
      : "#fff",
  borderRadius: "10px",
  p: 2,
  width:"250px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  position: "relative",
  overflow: "hidden",
  boxSizing: "border-box",
  transition: "all 0.3s ease",

})
const getIconsBoxStyles = (isHovered, ind) => ({
  display: "flex",
  opacity: isHovered === ind ? 0.4 : 1,
  justifyContent: "center",
  position: "absolute",
  bottom: "10px",
  left: "50%",
  transform: "translateX(-60%)",
});
const getCatBoxStyles = (status) => ({
  textDecoration: status === "Completed" ? "line-through" : "none",
});

const getTitleBoxStyles = (status) => ({
  textDecoration: status === "Completed" ? "line-through" : "none",
});

const getDescBoxStyles = (status, expandIndex, ind) => ({
  cursor: "pointer",
  overflow: "hidden",
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: expandIndex === ind ? "unset" : 2,
  textDecoration: status === "Completed" ? "line-through" : "none",
});

export default Items;

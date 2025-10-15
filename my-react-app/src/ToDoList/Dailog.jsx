import React from "react";
import {Input,Button,Grid,InputAdornment,FormHelperText,TextField} from '@mui/material';
import {FormControl,InputLabel,Select,MenuItem,Box,Dialog, DialogTitle, DialogContent, DialogActions, Typography} from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
const Dailog=({open,handleClose,delopen,handledelClose,handlePopdel,handlepopEdit,existingTodo,catopen,handlecatClose,handleChangeCatogery,handleAddCategorie,error,newCatError})=>{
  console.log(existingTodo)
    return(
        <div>
            {/* <Dialog open={open} onClose={(event,reason)=>{if(reason=="backdropClick"|| reason=="escapeKeyDown"){return} handleClose()}}>
                    <DialogTitle sx={{display:"flex",gap:"30px"}}>Todo Already Exists <CloseIcon onClick={handleClose}/></DialogTitle>
                    <DialogContent>
                      <Typography><strong>Title:</strong> {existingTodo?.title}</Typography>
                      <Typography><strong>Description:</strong> {existingTodo?.description}</Typography>
                      <Typography><strong>Category:</strong> {existingTodo?.category}</Typography>
                    </DialogContent>
                    <DialogActions>
                      <Button onClick={handlepopEdit} variant="contained">Edit</Button>
                      <Button onClick={handleClose}>Close</Button>
                    </DialogActions>
                  </Dialog>
                   <Dialog open={delopen} onClose={(event,reason)=>{if(reason=="backdropClick"|| reason=="escapeKeyDown"){return} handledelClose()}}>
                    <DialogTitle sx={{display:"flex",gap:"30px"}}>Are you sure you want to delete this? <CloseIcon onClick={handledelClose}/> </DialogTitle>
                    <DialogActions>
                      <Button onClick={handlePopdel} variant="contained">Yes</Button>
                      <Button onClick={handledelClose} varaint="contained">No</Button>
                    </DialogActions>
                  </Dialog>
                    <Dialog open={catopen} onClose={(event,reason)=>{if(reason=="backdropClick" || reason=="escapeKeyDown"){return }handlecatClose()}} PaperProps={{sx:{height:200}}}>
                    <DialogTitle sx={{display:"flex",gap:"30px"}}>Are you sure you want to Add this? <CloseIcon onClick={handlecatClose}/> </DialogTitle>
                                        <DialogContent>
                    <Box sx={{height:"50px"}}>
                            <TextField
                              label="Enter Catogery"
                              name="catogery"
                              variant="outlined"
                              // value={formData.title}
                              onChange={handleChangeCatogery}
                              // onKeyDown={handleEnter}
                              sx={{
                                width: 300,
                                backgroundColor: "#fff",
                                "& .MuiInputBase-root": { height: 50 },
                              }}
                            />
                            <FormHelperText
                              error
                              style={{
                                // visibility: error.titleError ? "visible" : "hidden",
                                minHeight: "20px",
                              }}
                            >
                              {newCatError|| ""} 
                            </FormHelperText>
                          </Box>
                      </DialogContent>

                    <DialogActions>
                      <Button onClick={handleAddCategorie} variant="contained">Yes</Button>
                      <Button onClick={handlecatClose} varaint="contained">No</Button>
                    </DialogActions>
                  </Dialog> */}
                  <Dialog open={open||delopen ||catopen} onClose={(event,reason)=>{
                    if(reason==="backdropClick" || reason=="escapeKeyDown"){
                      return;
                    }
                    handleClose()
                    handledelClose()
                    handlecatClose();
                  }}> 
                     {
                      open&&(
                        <>
                            <DialogTitle sx={{display:"flex",gap:"30px"}}>Todo Already Exists <CloseIcon onClick={handleClose}/></DialogTitle>
                              <DialogContent>
                                <Typography><strong>Title:</strong> {existingTodo?.title}</Typography>
                                <Typography><strong>Description:</strong> {existingTodo?.description}</Typography>
                                <Typography><strong>Category:</strong> {existingTodo?.category}</Typography>
                              </DialogContent>
                              <DialogActions>
                                <Button onClick={handlepopEdit} variant="contained">Edit</Button>
                                <Button onClick={handleClose}>Close</Button>
                              </DialogActions>
                        </>
                      )
                     }
                     {
                       delopen&&(
                        <>
                            <DialogTitle sx={{display:"flex",gap:"30px"}}>Are you sure you want to delete this? <CloseIcon onClick={handledelClose}/> </DialogTitle>
                            <DialogActions>
                              <Button onClick={handlePopdel} variant="contained">Yes</Button>
                              <Button onClick={handledelClose} varaint="contained">No</Button>
                            </DialogActions>
                        </>
                       )
                     }
                     {
                        catopen&&(
                          <>
                            <DialogTitle sx={{display:"flex",gap:"30px"}}>Are you sure you want to Add this? <CloseIcon onClick={handlecatClose}/> </DialogTitle>
                              <DialogContent>
                                    <Box sx={{height:"50px"}}>
                                            <TextField
                                              label="Enter Catogery"
                                              name="catogery"
                                              variant="outlined"
                                              // value={formData.title}
                                              onChange={handleChangeCatogery}
                                              // onKeyDown={handleEnter}
                                              sx={{
                                                width: 300,
                                                backgroundColor: "#fff",
                                                "& .MuiInputBase-root": { height: 50 },
                                              }}
                                            />
                                            <FormHelperText
                                              error
                                              style={{
                                                // visibility: error.titleError ? "visible" : "hidden",
                                                minHeight: "20px",
                                              }}
                                            >
                                              {newCatError|| ""} 
                                            </FormHelperText>
                                          </Box>
                                </DialogContent>
                                <DialogActions>
                                  <Button onClick={handleAddCategorie} variant="contained">Yes</Button>
                                  <Button onClick={handlecatClose} varaint="contained">No</Button>
                                </DialogActions>
                          </>
                        )
                     }

                  </Dialog>
        </div>
    )

}
export default Dailog;
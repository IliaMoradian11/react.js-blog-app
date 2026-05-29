import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import {
  Button,
  Grid,
  TextareaAutosize,
  TextField,
  Typography,
} from "@mui/material";

import { SEND_COMMENT } from "../graphql/mutations";
import { toast } from "react-toastify";

export default function CommentForm({ slug }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [sendComment, { data, loading, error }] = useMutation(SEND_COMMENT, {
    variables: { name, email, text, slug },
  });

  if (data) toast.success("کامنت ارسال شد و منتظر تایید می باشد");

  if (error) toast.error("مشکلی در ارسال پیش آمد");

  function changeHandler(e) {
    const value = e.target.value;
    switch (e.target.name) {
      case "name":
        setName(value);
        break;
      case "email":
        setEmail(value);
        break;
      case "text":
        setText(value);
        break;
    }
  }

  function sendHandler() {
    if (name || email || text) {
      sendComment();
      setName("");
      setEmail("");
      setText("");
    } else {
      toast.warn("لطفا درون فرم ها مقادیر معتبر وارد کنید");
    }
  }

  return (
    <Grid
      container
      sx={{
        boxShadow: "rgba(0,0,0,0.1) 0 4px 12px",
        borderRadius: 4,
        py: 1,
        mt: 5,
      }}
    >
      <Grid size={12} sx={{ margin: 2 }}>
        <Typography
          component="p"
          variant="h6"
          color="primary"
          sx={{ fontWeight: 700 }}
        >
          فرم ارسال کامنت
        </Typography>
      </Grid>
      <Grid size={12} sx={{ m: 2 }}>
        <TextField
          label="نام کاربری"
          variant="outlined"
          name="name"
          value={name}
          onChange={changeHandler}
          sx={{ width: "100%", mb: 4 }}
        />
        <TextField
          label="ایمیل"
          variant="outlined"
          name="email"
          value={email}
          onChange={changeHandler}
          sx={{ width: "100%", mb: 4 }}
        />
        <TextField
          label="متن کامنت"
          variant="outlined"
          name="text"
          value={text}
          onChange={changeHandler}
          sx={{ width: "100%" }}
          multiline
          minRows={4}
        />
      </Grid>
      <Grid size={12} sx={{ m: 2 }}>
        {loading ? (
          <Button variant="contained" disabled>
            در حال ارسال
          </Button>
        ) : (
          <Button variant="contained" onClick={sendHandler}>
            ارسال
          </Button>
        )}
      </Grid>
    </Grid>
  );
}

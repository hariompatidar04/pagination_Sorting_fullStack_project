import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Divider from "@mui/material/Divider";
import { IoMdClose } from "react-icons/io";
import { FaReact, FaDatabase, FaServer } from "react-icons/fa";

export default function ProjectInfoModal() {
  const [open, setOpen] = React.useState(true);

  const handleClose = () => setOpen(false);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "90%", sm: 500 }, // responsive width
    maxHeight: "80vh", // maximum height
    bgcolor: "white",
    border: "2px solid #1976d2",
    boxShadow: 24,
    p: 4,
    borderRadius: 3,
    overflowY: "auto", // scrollable if content is long
  };

  return (
    <div>
      <Modal
        open={open}
        // onClose={handleClose}
        aria-labelledby="project-info-title"
        aria-describedby="project-info-description"
      >
        <Box sx={style} className="relative">
          {/* Close Button */}
          <Button
            onClick={handleClose}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              minWidth: "auto",
              p: 0,
              bgcolor: "white",
              borderRadius: "50%",
              boxShadow: 2,
            }}
          >
            <IoMdClose size={28} color="primary" />
          </Button>

          {/* Title */}
          <Typography
            id="project-info-title"
            variant="h5"
            component="h2"
            sx={{ mb: 2, color: "#1976d2", fontWeight: "bold" }}
          >
            Project: Pagination & Sorting Web App
          </Typography>

          <Divider sx={{ mb: 2 }} />

          {/* Description */}
          <Typography sx={{ mb: 2 }}>
            This is a <strong>dynamic web application</strong> that allows users
            to view, search, filter, sort, and paginate data efficiently. The
            goal of the project is to provide a responsive and user-friendly
            experience for handling large datasets.
          </Typography>

          {/* Frontend Stack */}
          <Typography sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <FaReact color="#61dafb" size={20} style={{ marginRight: 8 }} />
            <strong>Frontend:</strong> React, Material UI, React Router, React
            Redux, React DOM, React Spinner.
          </Typography>

          {/* Backend Stack */}
          <Typography sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <FaServer color="#6e5494" size={20} style={{ marginRight: 8 }} />
            <strong>Backend:</strong> Spring Boot
          </Typography>

          {/* Database */}
          <Typography sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <FaDatabase color="#336791" size={20} style={{ marginRight: 8 }} />
            <strong>Database:</strong> PostgreSQL
          </Typography>

          {/* Features List */}
          <Typography sx={{ mb: 1, fontWeight: "bold" }}>
            Key Features:
          </Typography>
          <ul style={{ marginLeft: "1rem", paddingLeft: 0 }}>
            <li>Dynamic Pagination for large datasets</li>
            <li>Sorting by multiple criteria (asc/desc)</li>
            <li>Search and filter functionality</li>
            <li>Responsive UI with Material UI</li>
            <li>State management with React Redux</li>
            <li>Integration with Spring Boot backend API</li>
          </ul>

          <Divider sx={{ mt: 2, mb: 2 }} />

          <Typography sx={{ fontStyle: "italic", color: "gray" }}>
            This project demonstrates a full-stack solution combining modern
            frontend frameworks with a robust backend and relational database.
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}

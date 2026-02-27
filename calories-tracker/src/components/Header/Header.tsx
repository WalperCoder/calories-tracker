import { Toolbar, Typography} from "@mui/material";
import {NavLink} from "react-router-dom";

const Header = () => {
    return (
        <Toolbar sx={{borderBottom: "2px solid #2196f3", pb: 3}}>
            <Typography variant="h3" color="info" component={NavLink} to='/'  >
                Calories Tracker
            </Typography>
        </Toolbar>
    );
};

export default Header;
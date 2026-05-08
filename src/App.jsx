import { useState } from "react";
import { Container, Grid } from "@mui/material";
import Navbar from "./components/Navbar";
import SliderSelect from "./components/SliderSelect";
import TenureSelect from "./components/TenureSelect";
import ResultChart from "./components/ResultChart";

function App() {
  const [data, setData] = useState({
    homeValue: 4500,
    downPayment: 4500 * 0.6,
    loanAmount: 4500 * 0.4,
    loanTerm: 5,
    interestRate: 7,
  });

  return (
    <div className="App">
      <Navbar />
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={6}>
            <SliderSelect data={data} setData={setData} />
            <TenureSelect data={data} setData={setData} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ResultChart data={data} />
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}

export default App;
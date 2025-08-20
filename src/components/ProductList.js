import { Link } from "react-router-dom";
import { Grid, Typography, Card, CardActionArea, CardMedia, CardContent,  } from "@mui/material";

const ProductList = (props) => {
  return (
    <div>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ mt: 2, fontWeight: "bold" }}
      >
        Welcome to My App
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {props.products.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <Card sx={{ maxWidth: 345, height: "100%" }}>
              <CardActionArea component={Link} to={`/${product.id}`}>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.title}
                  sx={{ objectFit: "contain", p: 2 }}
                />
                <CardContent>
                  <Typography
                    gutterBottom
                    variant="h6"
                    component="div"
                    noWrap
                  >
                    {product.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Price: ${product.price}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default ProductList;
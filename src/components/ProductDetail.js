import { Button, Grid, Card, CardContent, Typography, Box, CardMedia } from "@mui/material";
import { Link, useParams } from "react-router-dom";

const ProductDetail = ({products}) => {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);
  if (!product) return <h1>Product not Found</h1>;
  return (
    <Box sx={{ p: 3 }}>
      <Button
        component={Link}
        to="/home"
        variant="contained"
        sx={{ mb: 3 }}
      >
        Home
      </Button>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Card sx={{ p: 2 }}>
            <CardMedia
              component="img"
              image={product.image}
              alt={product.title}
              sx={{ objectFit: "contain", height: 300 }}
            />
          </Card>
        </Grid>

        <Grid item xs={12} md={7}>
          <Card sx={{ p: 2 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                {product.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" gutterBottom>
                {product.description}
              </Typography>
              <Typography
                variant="h6"
                sx={{ mt: 2, fontWeight: "bold", color: "primary.main" }}
              >
                Price: ${product.price}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
    </Box>
  );
};

export default ProductDetail;
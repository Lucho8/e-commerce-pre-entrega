import { useState } from "react";
import Item from "../Item/Item";
import { Row, Col, Pagination } from "react-bootstrap";
import styled from "styled-components";
import "./ItemList.css";

const StyledContainer = styled.div`
  padding: 20px 0;
  margin-top: 15px;
`;

const ItemList = ({ productos }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentProducts = productos.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(productos.length / itemsPerPage);

  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToPage = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <StyledContainer>
      <Row className="g-4">
        {currentProducts.map((prod) => (
          <Col key={prod.id} xs={12} sm={6} md={4} lg={3}>
            <Item {...prod} />
          </Col>
        ))}
      </Row>

      {totalPages > 1 && (
        <Pagination className="justify-content-center mt-5">
          <Pagination.Prev onClick={handlePrev} disabled={currentPage === 1} />

          {[...Array(totalPages)].map((_, index) => (
            <Pagination.Item
              key={index + 1}
              active={index + 1 === currentPage}
              onClick={() => goToPage(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))}

          <Pagination.Next
            onClick={handleNext}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      )}
    </StyledContainer>
  );
};

export default ItemList;

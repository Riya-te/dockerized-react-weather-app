import React from 'react';
import styled from 'styled-components';

const PredictionsContainer = styled.div`
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  padding: 18px;
  border-radius: 20px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
`;

const MeteorologicalPredictions = ({ predictions }) => {
  return (
    <PredictionsContainer>
      <h3 style={{ marginTop: 0 }}>Forecast insight</h3>
      <p style={{ marginBottom: 0 }}>{predictions}</p>
    </PredictionsContainer>
  );
};

export default MeteorologicalPredictions;

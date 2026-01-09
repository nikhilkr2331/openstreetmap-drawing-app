interface Props {
  setDrawType: (type: string) => void;
}

const DrawToolbar = ({ setDrawType }: Props) => {
  return (
    <div style={{ position: "absolute", top: 20, left: 20, zIndex: 1000 }}>
      <button onClick={() => setDrawType("polygon")}>Polygon</button>
      <button onClick={() => setDrawType("rectangle")}>Rectangle</button>
      <button onClick={() => setDrawType("circle")}>Circle</button>
      <button onClick={() => setDrawType("line")}>Line</button>
    </div>
  );
};

export default DrawToolbar;

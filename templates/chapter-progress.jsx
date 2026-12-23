// ChatCut motion graphic example, 1920×42 at 1920×1080.
// Declare the labels as editable text props or replace them per project.
// Replace boundaries with actual chapter start frames and the body end frame.
const Component = ({ item }) => {
  const frame = useCurrentFrame();
  const labels = ["开场", "流程", "总结"];
  const boundaries = [0, 600, 1800, 2400];
  const rootStyle = {
    position: "absolute", inset: 0, display: "flex",
    backgroundColor: "#895283", fontFamily: "Noto Sans SC",
  };
  return <div style={rootStyle}>{labels.map((label, index) => {
    const progress = Math.max(0, Math.min(1, (frame - boundaries[index]) / (boundaries[index + 1] - boundaries[index])));
    const sectionStyle = {
      position: "relative", flex: 1, display: "flex", alignItems: "center",
      justifyContent: "center", overflow: "hidden",
      borderRight: index < labels.length - 1 ? "1px solid rgba(255,255,255,.4)" : "none",
    };
    const fillStyle = { position: "absolute", left: 0, top: 0, bottom: 0, width: (progress * 100) + "%", backgroundColor: "#F9CA43" };
    const textStyle = { position: "relative", fontSize: 24, fontWeight: 700, color: "#FFFFFF", textShadow: "0 1px 3px #56314d" };
    return <div key={index} style={sectionStyle}><div style={fillStyle}/><div style={textStyle}>{label}</div></div>;
  })}</div>;
};

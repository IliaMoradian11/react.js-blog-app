import { TailSpin } from "react-loader-spinner";

export default function Loading() {
  return (
    <div
      style={{
        width: "100%",
        height: "1000px",
        display: "flex",
        justifyContent: "center",
        paddingTop: "20px",
      }}
    >
      <TailSpin width={100} height={100} color="grey" ariaLabel="loading" />
    </div>
  );
}

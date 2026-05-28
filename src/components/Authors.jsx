import { useQuery } from "@apollo/client/react";

import { GET_AUTHORS } from "../graphql/queries";

export default function Authors() {
  const { data, loading, error } = useQuery(GET_AUTHORS);

  if (loading) {
    return <p>Loading</p>;
  }

  if (error) {
    alert(error);
    return;
  }

  return (
    <div>
      {data?.authors.map(({ id, name, avatar }) => (
        <div key={id}>
          <img src={avatar.url} alt={`${name}`} />
          <p>{name}</p>
        </div>
      ))}
    </div>
  );
}

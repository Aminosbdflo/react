import React from "react";

export default function Map() {
  const users = ["amine", "khadija", "younes", "brahim", "fatimazahra"];

  return (
    <ul>
      {users.map((e, i) => (
        <li key={i}>{e}</li>
      ))}
    </ul>
  );
}

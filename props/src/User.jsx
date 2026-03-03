function User({ user }) {
  return (
    <>
      {/* <h1>User Component</h1> */}
      <h1>Recevied Data from Props : {user.name}</h1>
      <h1>Age : {user.age}</h1>
      <h1>Age : {user.email}</h1>
      <hr />
    </>
  );
}
export default User;

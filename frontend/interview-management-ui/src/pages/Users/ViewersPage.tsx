import UsersPage from "./components/UsersPage";

function ViewersPage() {
  return (
    <UsersPage
      title="Manage Viewers"
      description="View, manage and organize all viewers."
      buttonText="+ ADD VIEWER"
      roleName="Viewer"
    />
  );
}

export default ViewersPage;
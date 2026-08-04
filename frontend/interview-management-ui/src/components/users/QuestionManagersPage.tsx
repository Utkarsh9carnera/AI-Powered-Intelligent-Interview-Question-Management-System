import UsersPage from "../../pages/Users/components/UsersPage";

function QuestionManagersPage() {
  return (
    <UsersPage
      title="Manage Question Managers"
      description="View, manage and organize all question managers."
      buttonText="+ ADD QUESTION MANAGER"
      roleName="Question Manager"
    />
  );
}

export default QuestionManagersPage;
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import DashboardPage from "./components/pages/dashboard";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();
function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<DashboardPage />
			<ToastContainer />
		</QueryClientProvider>
	);
}

export default App;

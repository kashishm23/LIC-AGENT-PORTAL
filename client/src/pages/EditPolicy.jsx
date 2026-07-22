import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout/Layout";
import PolicyForm from "../components/policies/PolicyForm";
import API from "../services/api";

function EditPolicy() {
  const { id } = useParams();

  const [policy, setPolicy] = useState(null);

  useEffect(() => {
    fetchPolicy();
  }, []);

  const fetchPolicy = async () => {
    try {
      const res = await API.get(`/policies/${id}`);
      setPolicy(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!policy) {
    return (
      <Layout>
        <h3>Loading...</h3>
      </Layout>
    );
  }

  return (
    <Layout>
      <PolicyForm
        initialData={policy}
        isEdit={true}
        policyId={id}
      />
    </Layout>
  );
}

export default EditPolicy;
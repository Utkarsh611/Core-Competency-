import pickle


def load_model():
    # Load the model from the pickle file
    with open('pipeline (1).pkl', 'rb') as f:
        model = pickle.load(f)
    return model

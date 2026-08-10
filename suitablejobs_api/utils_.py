import numpy as np


def get_top_n_class_names(model, X_new, N=10):
    # Predict class probabilities
    probabilities = model.predict_proba(X_new)

    # Get the indices of the top N probabilities for the first instance
    top_indices = np.argsort(probabilities[0])[-N:][::-1]

    # Get the class names corresponding to these indices
    predicted_class_names = [model.classes_[i] for i in top_indices]

    return predicted_class_names

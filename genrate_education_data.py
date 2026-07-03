import pandas as pd
import numpy as np
import os

def generate_education_dataset(num_records=5000):
    """Generate education and social media distraction dataset"""
    print("Generating education & social media distraction dataset...")
    
    np.random.seed(42)
    
    data = {
        'Student_ID': [f"S{i:06d}" for i in range(1, num_records + 1)],
        'Age': np.random.randint(16, 31, num_records),
        'Gender': np.random.choice(['Male', 'Female', 'Other'], num_records, p=[0.48, 0.48, 0.04]),
        'Education_Level': np.random.choice(
            ['High School', 'Diploma', 'Undergraduate', 'Postgraduate'],
            num_records,
            p=[0.25, 0.20, 0.45, 0.10]
        ),
        'Study_Hours': np.round(np.random.uniform(1, 10, num_records), 1),
        'Social_Media_Hours': np.round(np.random.uniform(0, 8, num_records), 1),
        'Sleep_Hours': np.round(np.random.uniform(4, 10, num_records), 1),
        'Attendance_Percent': np.random.randint(50, 101, num_records),
        'Assignment_Completion_Percent': np.random.randint(40, 101, num_records),
        'Screen_Time_Hours': np.round(
            np.random.uniform(1, 12, num_records),
            1
        ),
        'Exercise_Hours_Per_Week': np.round(np.random.uniform(0, 10, num_records), 1),
        'Stress_Level': np.random.choice(['Low', 'Medium', 'High'], num_records, p=[0.3, 0.5, 0.2]),
        'GPA': np.round(np.random.uniform(2.0, 4.0, num_records), 2),
        'Internet_Usage': np.random.choice(['Low', 'Medium', 'High'], num_records, p=[0.2, 0.5, 0.3]),
        'Device_Used': np.random.choice(['Mobile', 'Laptop', 'Tablet'], num_records, p=[0.55, 0.35, 0.10]),
        'Main_Social_Platform': np.random.choice(
            ['Instagram', 'YouTube', 'Facebook', 'WhatsApp', 'TikTok', 'Snapchat'],
            num_records
        ),
        'Social_Media_Distraction_Score': np.round(np.random.uniform(0, 100, num_records), 1),
        'Focus_Level': np.round(np.random.uniform(0, 100, num_records), 1),
        'Academic_Performance': np.random.choice(
            ['Excellent', 'Good', 'Average', 'Below Average'],
            num_records,
            p=[0.15, 0.35, 0.35, 0.15]
        )
    }
    
    df = pd.DataFrame(data)
    
    # Save to Excel
    os.makedirs('dataset', exist_ok=True)
    df.to_excel('dataset/education_distraction_dataset.xlsx', index=False)
    print(f"✓ Dataset generated: {num_records} records")
    return df

if __name__ == "__main__":
    df = generate_education_dataset()
    print("\nDataset Preview:")
    print(df.head())

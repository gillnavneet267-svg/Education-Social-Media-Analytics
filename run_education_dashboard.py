#!/usr/bin/env python3
"""
Education & Social Media Distraction Analytics Dashboard
Generates visualizations for education metrics and social media impact
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import os
import sys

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
    os.makedirs('dataset', exist_ok=True)
    df.to_excel('dataset/education_distraction_dataset.xlsx', index=False)
    print(f"✓ Dataset generated: {num_records} records")
    return df

def load_data():
    """Load education dataset"""
    if not os.path.exists('dataset/education_distraction_dataset.xlsx'):
        return generate_education_dataset()
    
    df = pd.read_excel('dataset/education_distraction_dataset.xlsx')
    df = df.drop_duplicates()
    df = df.dropna()
    return df

def generate_all_graphs(df):
    """Generate all education dashboard graphs"""
    print("Generating graphs...")
    
    os.makedirs('static/images', exist_ok=True)
    sns.set_style('whitegrid')
    plt.rcParams['figure.figsize'] = (7, 4)  # Smaller default size
    
    graphs = [
        ('gender_distribution', lambda: plot_gender_distribution(df)),
        ('education_level_distribution', lambda: plot_education_level(df)),
        ('study_vs_social_media', lambda: plot_study_vs_social_media(df)),
        ('social_media_distraction_score', lambda: plot_distraction_score(df)),
        ('gpa_distribution', lambda: plot_gpa_distribution(df)),
        ('social_media_platform_usage', lambda: plot_social_platform(df)),
        ('device_usage_distribution', lambda: plot_device_usage(df)),
        ('academic_performance_distribution', lambda: plot_academic_performance(df)),
        ('stress_level_distribution', lambda: plot_stress_distribution(df)),
        ('sleep_hours_distribution', lambda: plot_sleep_distribution(df)),
        ('gpa_vs_distraction_score', lambda: plot_gpa_vs_distraction(df)),
        ('attendance_vs_social_media', lambda: plot_attendance_vs_social(df)),
        ('internet_usage_distribution', lambda: plot_internet_usage(df)),
        ('screen_time_vs_focus', lambda: plot_screen_time_vs_focus(df)),
        ('social_media_hours_distribution', lambda: plot_social_media_hours(df))
    ]
    
    for name, plot_func in graphs:
        try:
            plot_func()
            print(f"  ✓ {name}")
        except Exception as e:
            print(f"  ✗ {name}: {str(e)}")

def plot_gender_distribution(df):
    plt.figure(figsize=(5, 5))
    gender_counts = df['Gender'].value_counts()
    colors = ['#667eea', '#764ba2', '#f093fb']
    plt.pie(gender_counts, labels=gender_counts.index, autopct='%1.1f%%', 
            colors=colors, startangle=90)
    plt.title('Gender Distribution', fontsize=12, fontweight='bold')
    plt.savefig('static/images/gender_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_education_level(df):
    plt.figure(figsize=(7, 4))
    edu_counts = df['Education_Level'].value_counts()
    plt.bar(edu_counts.index, edu_counts.values, color='#667eea')
    plt.title('Education Level Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('Education Level')
    plt.ylabel('Count')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('static/images/education_level_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_study_vs_social_media(df):
    plt.figure(figsize=(7, 4))
    plt.scatter(df['Study_Hours'], df['Social_Media_Hours'], alpha=0.5, c='#667eea', s=20)
    plt.title('Study Hours vs Social Media Hours', fontsize=12, fontweight='bold')
    plt.xlabel('Study Hours per Day')
    plt.ylabel('Social Media Hours per Day')
    plt.savefig('static/images/study_vs_social_media.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_distraction_score(df):
    plt.figure(figsize=(7, 4))
    sns.histplot(df['Social_Media_Distraction_Score'], bins=20, kde=True, color='#764ba2')
    plt.title('Social Media Distraction Score Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('Distraction Score (0-100)')
    plt.ylabel('Count')
    plt.savefig('static/images/social_media_distraction_score.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_gpa_distribution(df):
    plt.figure(figsize=(7, 4))
    sns.histplot(df['GPA'], bins=20, kde=True, color='#f093fb')
    plt.title('GPA Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('GPA')
    plt.ylabel('Count')
    plt.savefig('static/images/gpa_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_social_platform(df):
    plt.figure(figsize=(7, 4))
    platform_counts = df['Main_Social_Platform'].value_counts()
    plt.bar(platform_counts.index, platform_counts.values, color='#667eea')
    plt.title('Main Social Media Platform Usage', fontsize=12, fontweight='bold')
    plt.xlabel('Platform')
    plt.ylabel('Number of Students')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('static/images/social_media_platform_usage.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_device_usage(df):
    plt.figure(figsize=(5, 5))
    device_counts = df['Device_Used'].value_counts()
    colors = ['#667eea', '#764ba2', '#f093fb']
    plt.pie(device_counts, labels=device_counts.index, autopct='%1.1f%%', 
            colors=colors, startangle=90)
    plt.title('Device Usage Distribution', fontsize=12, fontweight='bold')
    plt.savefig('static/images/device_usage_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_academic_performance(df):
    plt.figure(figsize=(7, 4))
    perf_order = ['Excellent', 'Good', 'Average', 'Below Average']
    perf_counts = df['Academic_Performance'].value_counts().reindex(perf_order)
    colors_map = {'Excellent': '#06d6a0', 'Good': '#667eea', 'Average': '#f093fb', 'Below Average': '#ef476f'}
    bar_colors = [colors_map[p] for p in perf_order]
    plt.bar(perf_order, perf_counts.values, color=bar_colors)
    plt.title('Academic Performance Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('Performance Level')
    plt.ylabel('Count')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('static/images/academic_performance_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_stress_distribution(df):
    plt.figure(figsize=(7, 4))
    stress_counts = df['Stress_Level'].value_counts()
    colors = {'Low': '#06d6a0', 'Medium': '#f093fb', 'High': '#ef476f'}
    bar_colors = [colors.get(s, '#667eea') for s in stress_counts.index]
    plt.bar(stress_counts.index, stress_counts.values, color=bar_colors)
    plt.title('Stress Level Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('Stress Level')
    plt.ylabel('Count')
    plt.savefig('static/images/stress_level_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_sleep_distribution(df):
    plt.figure(figsize=(7, 4))
    sns.histplot(df['Sleep_Hours'], bins=20, kde=True, color='#667eea')
    plt.title('Sleep Hours Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('Sleep Hours per Night')
    plt.ylabel('Count')
    plt.savefig('static/images/sleep_hours_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_gpa_vs_distraction(df):
    plt.figure(figsize=(7, 4))
    plt.scatter(df['Social_Media_Distraction_Score'], df['GPA'], alpha=0.5, c='#764ba2', s=20)
    plt.title('GPA vs Social Media Distraction Score', fontsize=12, fontweight='bold')
    plt.xlabel('Distraction Score (0-100)')
    plt.ylabel('GPA')
    plt.savefig('static/images/gpa_vs_distraction_score.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_attendance_vs_social(df):
    plt.figure(figsize=(7, 4))
    plt.scatter(df['Social_Media_Hours'], df['Attendance_Percent'], alpha=0.5, c='#f093fb', s=20)
    plt.title('Attendance vs Social Media Hours', fontsize=12, fontweight='bold')
    plt.xlabel('Social Media Hours per Day')
    plt.ylabel('Attendance (%)')
    plt.savefig('static/images/attendance_vs_social_media.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_internet_usage(df):
    plt.figure(figsize=(7, 4))
    internet_counts = df['Internet_Usage'].value_counts()
    colors = {'Low': '#06d6a0', 'Medium': '#667eea', 'High': '#ef476f'}
    bar_colors = [colors.get(i, '#f093fb') for i in internet_counts.index]
    plt.bar(internet_counts.index, internet_counts.values, color=bar_colors)
    plt.title('Internet Usage Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('Internet Usage Level')
    plt.ylabel('Count')
    plt.savefig('static/images/internet_usage_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_screen_time_vs_focus(df):
    plt.figure(figsize=(7, 4))
    plt.scatter(df['Screen_Time_Hours'], df['Focus_Level'], alpha=0.5, c='#667eea', s=20)
    plt.title('Screen Time vs Focus Level', fontsize=12, fontweight='bold')
    plt.xlabel('Screen Time (hours per day)')
    plt.ylabel('Focus Level (0-100)')
    plt.savefig('static/images/screen_time_vs_focus.png', dpi=90, bbox_inches='tight')
    plt.close()

def plot_social_media_hours(df):
    plt.figure(figsize=(7, 4))
    sns.histplot(df['Social_Media_Hours'], bins=15, kde=True, color='#f093fb')
    plt.title('Daily Social Media Hours Distribution', fontsize=12, fontweight='bold')
    plt.xlabel('Social Media Hours per Day')
    plt.ylabel('Count')
    plt.savefig('static/images/social_media_hours_distribution.png', dpi=90, bbox_inches='tight')
    plt.close()

if __name__ == "__main__":
    print("=" * 60)
    print("Education & Social Media Distraction Analytics Dashboard")
    print("=" * 60)
    
    try:
        df = load_data()
        print(f"✓ Data loaded: {df.shape[0]} records")
        generate_all_graphs(df)
        print("\n" + "=" * 60)
        print("✓ All graphs generated successfully!")
        print("✓ Open 'index.html' in your browser to view the dashboard")
        print("=" * 60)
    except Exception as e:
        print(f"\n✗ Error: {str(e)}", file=sys.stderr)
        sys.exit(1)

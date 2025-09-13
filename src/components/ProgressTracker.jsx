import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { Progress } from './ui/Progress';
import { Trophy, Target, TrendingUp, Award } from 'lucide-react';

export function ProgressTracker({ 
  variant = 'linear',
  userProgress = {
    level: 1,
    experience: 150,
    experienceToNext: 300,
    totalLessons: 20,
    completedLessons: 5,
    badges: [],
    streak: 3
  },
  className 
}) {
  const progressPercentage = (userProgress.experience / userProgress.experienceToNext) * 100;
  const lessonProgress = (userProgress.completedLessons / userProgress.totalLessons) * 100;

  if (variant === 'circular') {
    return (
      <Card className={className}>
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-8 border-muted flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold">{userProgress.level}</div>
                  <div className="text-xs text-muted-foreground">Level</div>
                </div>
              </div>
              <div 
                className="absolute top-0 left-0 w-24 h-24 rounded-full border-8 border-primary border-t-transparent border-r-transparent transition-all duration-500"
                style={{
                  transform: `rotate(${(progressPercentage / 100) * 360}deg)`
                }}
              />
            </div>
            <div className="space-y-1">
              <div className="font-medium">{userProgress.experience} / {userProgress.experienceToNext} XP</div>
              <div className="text-sm text-muted-foreground">to level {userProgress.level + 1}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5" />
          Your Progress
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Level Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant="outline">Level {userProgress.level}</Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                {userProgress.streak} day streak
              </div>
            </div>
            <span className="text-sm font-medium">
              {userProgress.experience} / {userProgress.experienceToNext} XP
            </span>
          </div>
          <Progress value={progressPercentage} />
        </div>

        {/* Lesson Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Lessons Completed</span>
            </div>
            <span className="text-sm font-medium">
              {userProgress.completedLessons} / {userProgress.totalLessons}
            </span>
          </div>
          <Progress value={lessonProgress} />
        </div>

        {/* Badges */}
        {userProgress.badges.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Recent Achievements</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {userProgress.badges.slice(0, 3).map((badge, index) => (
                <Badge key={index} variant="success" className="text-xs">
                  {badge}
                </Badge>
              ))}
              {userProgress.badges.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{userProgress.badges.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{userProgress.level}</div>
            <div className="text-xs text-muted-foreground">Level</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{userProgress.completedLessons}</div>
            <div className="text-xs text-muted-foreground">Lessons</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{userProgress.streak}</div>
            <div className="text-xs text-muted-foreground">Streak</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}